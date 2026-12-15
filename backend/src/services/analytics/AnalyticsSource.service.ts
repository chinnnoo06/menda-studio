import DataSource from "../../models/company/DataSource";
import { DataSourceRepository } from "../../repositories/company/DataSource.repository";
import { DataSourceStatus, DataSourceType } from "../../types/enums/company/dataSource.enums";

export type TActiveSources = Record<DataSourceType, DataSource | null>

export class AnalyticsSourceService {

    // Las fuentes que se pueden consultar: las que existen y no están apagadas. Una fuente en `error`
    // se vuelve a intentar (pudo arreglarse), pero leer nunca cambia su estado: eso lo hace "Probar conexión"
    static async getActiveSources(companyId: number): Promise<TActiveSources> {
        const sources = await DataSourceRepository.findByCompanyId(companyId);

        const active = (type: DataSourceType) =>
            sources.find(source => source.type === type && source.status !== DataSourceStatus.OFF) ?? null;

        return {
            [DataSourceType.GA4]: active(DataSourceType.GA4),
            [DataSourceType.GSC]: active(DataSourceType.GSC),
            // PostHog queda fuera de la fase 1
            [DataSourceType.POSTHOG]: null
        };
    }

    // Corre la consulta de una fuente. `off` si no está activa; `error` si falla (con un reintento)
    static async read<T>(source: DataSource | null, label: string, query: (identifier: string) => Promise<T>): Promise<{ status: DataSourceStatus, data: T | null }> {
        if (!source) return { status: DataSourceStatus.OFF, data: null };

        try {
            return { status: DataSourceStatus.OK, data: await query(source.identifier) };
        } catch (firstError) {
            if (!this.isRetryable(firstError)) {
                console.error(`${label} (empresa ${source.companyId}):`, this.describe(firstError));
                return { status: DataSourceStatus.ERROR, data: null };
            }

            try {
                await new Promise(resolve => setTimeout(resolve, 500));
                return { status: DataSourceStatus.OK, data: await query(source.identifier) };
            } catch (error) {
                console.error(`${label} (empresa ${source.companyId}):`, this.describe(error));
                return { status: DataSourceStatus.ERROR, data: null };
            }
        }
    }

    // Estado de una fuente que la pantalla no consulta: el último de "Probar conexión", u `off`
    static savedStatus(source: DataSource | null): DataSourceStatus {
        return source?.status ?? DataSourceStatus.OFF;
    }

    static httpStatusOf(error: unknown): number | undefined {
        const err = error as { status?: number, response?: { status?: number } };
        return err?.response?.status ?? err?.status;
    }

    // Cuota (429), errores de Google (5xx) o de red: vale la pena un reintento. Permisos o IDs mal (4xx), no
    private static isRetryable(error: unknown) {
        const status = this.httpStatusOf(error);
        return status === undefined || status === 429 || status >= 500;
    }

    private static describe(error: unknown) {
        const status = this.httpStatusOf(error);
        const message = error instanceof Error ? error.message : String(error);
        return status ? `${status} ${message}` : message;
    }
}
