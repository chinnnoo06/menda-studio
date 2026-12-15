import DataSource from "../../models/company/DataSource";
import { GOOGLE_CLIENT_EMAIL } from "../../config/env";
import { hasGoogleCredentials } from "../../config/google";
import { GoogleAnalyticsRepository } from "../../repositories/analytics/GoogleAnalytics.repository";
import { SearchConsoleRepository } from "../../repositories/analytics/SearchConsole.repository";
import { DataSourceStatus, DataSourceType } from "../../types/enums/company/dataSource.enums";
import { TDataSourceTestResult } from "../../types/analytics/analytics.types";
import { AnalyticsSourceService } from "./AnalyticsSource.service";
import { AnalyticsCache } from "./AnalyticsCache.service";

export class DataSourceTestService {

    // "Probar conexión": hace una consulta mínima y guarda el resultado en la fuente
    static async testConnection(dataSource: DataSource): Promise<TDataSourceTestResult> {
        const lastError = await this.check(dataSource);

        dataSource.status = lastError ? DataSourceStatus.ERROR : DataSourceStatus.OK;
        dataSource.lastError = lastError;
        dataSource.lastTestedAt = new Date();
        await dataSource.save();

        AnalyticsCache.clearCompany(dataSource.companyId);

        return {
            status: dataSource.status,
            lastError: dataSource.lastError,
            lastTestedAt: dataSource.lastTestedAt
        };
    }

    // null si la conexión funciona; si no, el motivo en español
    private static async check(dataSource: DataSource): Promise<string | null> {
        if (!hasGoogleCredentials()) return "Faltan las credenciales de Google en el servidor";

        try {
            if (dataSource.type === DataSourceType.GA4) {
                await GoogleAnalyticsRepository.testConnection(dataSource.identifier);
            } else if (dataSource.type === DataSourceType.GSC) {
                await SearchConsoleRepository.testConnection(dataSource.identifier);
            }
            return null;
        } catch (error) {
            console.error(`Probar conexión ${dataSource.type} (empresa ${dataSource.companyId}):`, error instanceof Error ? error.message : error);
            if (this.isApiDisabled(error)) return this.apiDisabledMessage(dataSource.type);
            return this.errorMessage(dataSource.type, AnalyticsSourceService.httpStatusOf(error));
        }
    }

    // Google responde 403 también cuando la API no está activada en el proyecto de la cuenta de servicio
    static isApiDisabled(error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        return /has not been used in project|is disabled|SERVICE_DISABLED/i.test(message);
    }

    static apiDisabledMessage(type: DataSourceType) {
        const api = type === DataSourceType.GA4 ? "Google Analytics Data API" : "Google Search Console API";
        return `La ${api} no está activada en el proyecto de Google Cloud de la cuenta de servicio. Actívala en console.cloud.google.com > APIs y servicios`;
    }

    static errorMessage(type: DataSourceType, status?: number) {
        const name = type === DataSourceType.GA4 ? "Google Analytics" : "Search Console";

        if (status === 403 || status === 401) {
            return type === DataSourceType.GA4
                ? `La cuenta de Menda no tiene acceso a esta propiedad. Agrega ${GOOGLE_CLIENT_EMAIL} como Lector en GA4`
                : `La cuenta de Menda no tiene acceso a este sitio. Agrega ${GOOGLE_CLIENT_EMAIL} con permiso Restringido en Search Console`;
        }
        if (status === 400 || status === 404) {
            return type === DataSourceType.GA4
                ? "No existe una propiedad de GA4 con ese ID"
                : "No existe ese sitio en Search Console. Revisa la URL (por ejemplo sc-domain:dilae.com.mx)";
        }
        if (status === 429) return `${name} limitó las consultas. Intenta más tarde`;

        return `No se pudo conectar con ${name}. Intenta de nuevo`;
    }
}
