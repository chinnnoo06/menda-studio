import { getGoogleClient } from "../../config/google";
import { HttpError } from "../../utils/error";
import { TDateRange, TGSCRow } from "../../types/analytics/analytics.types";

const API = "https://www.googleapis.com/webmasters/v3";

const TIMEOUT = 20000;

type TGSCQuery = {
    dimensions?: ("date" | "query" | "page")[],
    rowLimit?: number
}

export class SearchConsoleRepository {

    private static client() {
        const client = getGoogleClient();
        if (!client) throw new HttpError(500, "Faltan las credenciales de Google en el servidor");
        return client;
    }

    // `sc-domain:dilae.com.mx` o `https://dilae.com.mx/`
    private static siteUrl(identifier: string) {
        return `${API}/sites/${encodeURIComponent(identifier.trim())}`;
    }

    // Sin dimensiones devuelve una sola fila con los totales del rango
    static async query(identifier: string, range: TDateRange, options: TGSCQuery = {}): Promise<TGSCRow[]> {
        const res = await this.client().request<{ rows?: TGSCRow[] }>({
            url: `${this.siteUrl(identifier)}/searchAnalytics/query`,
            method: "POST",
            data: {
                startDate: range.start,
                endDate: range.end,
                // Incluye los datos frescos (últimos 1 o 2 días, todavía provisionales), igual que la
                // interfaz de Search Console. Con "final" las cifras salen menores y sin los últimos días
                dataState: "all",
                ...(options.dimensions ? { dimensions: options.dimensions } : {}),
                ...(options.rowLimit ? { rowLimit: options.rowLimit } : {})
            },
            timeout: TIMEOUT
        });

        return res.data.rows ?? [];
    }

    // Revisa que la cuenta de servicio tenga acceso al sitio
    static async testConnection(identifier: string) {
        await this.client().request({ url: this.siteUrl(identifier), method: "GET", timeout: 15000 });
    }
}
