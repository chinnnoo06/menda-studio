import { AnalyticsPeriod, AnalyticsScreen } from "../../types/enums/analytics.enums";

const TTL_TODAY = 10 * 60 * 1000;
const TTL_DEFAULT = 60 * 60 * 1000;

type TEntry = { promise: Promise<unknown>, expiresAt: number };

// Caché en memoria por empresa + pantalla + periodo. Guarda la promesa para que varias peticiones
// esperen la misma consulta. Si falla o la respuesta es parcial, se olvida para reintentar
export class AnalyticsCache {

    private static entries = new Map<string, TEntry>();

    static ttl(period: AnalyticsPeriod) {
        return period === AnalyticsPeriod.TODAY ? TTL_TODAY : TTL_DEFAULT;
    }

    static key(companyId: number, screen: AnalyticsScreen, period: AnalyticsPeriod | null) {
        return `${companyId}:${screen}:${period ?? "-"}`;
    }

    static get<T extends { partial?: boolean }>(key: string, ttl: number, load: () => Promise<T>, now = Date.now()): Promise<T> {
        const cached = this.entries.get(key);

        if (cached && cached.expiresAt > now) return cached.promise as Promise<T>;

        const promise = load();
        const entry: TEntry = { promise, expiresAt: now + ttl };

        this.entries.set(key, entry);

        // Solo se borra si sigue siendo la misma entrada (otra petición pudo reemplazarla)
        const forget = () => {
            if (this.entries.get(key) === entry) this.entries.delete(key);
        };

        promise.then(data => { if (data.partial) forget(); }, forget);

        return promise;
    }

    // Al cambiar la configuración de una empresa (p. ej. "Probar conexión"), sus pantallas se vuelven a consultar
    static clearCompany(companyId: number) {
        const prefix = `${companyId}:`;
        [...this.entries.keys()].forEach(key => { if (key.startsWith(prefix)) this.entries.delete(key); });
    }

    static clear() {
        this.entries.clear();
    }
}
