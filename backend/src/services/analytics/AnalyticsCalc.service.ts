import { TBuckets, TComparedSearchTotals, TComparedValue, TGSCRow, TSearchQueryMover, TSearchTotals } from "../../types/analytics/analytics.types";

// Búsquedas con menos impresiones que esto en los dos periodos no entran en "suben" y "bajan"
export const MOVERS_MIN_IMPRESSIONS = 20;

const round = (value: number, decimals: number) => Math.round(value * 10 ** decimals) / 10 ** decimals;

// Cálculos puros de la analítica (sin base de datos ni APIs), probados con Jest
export class AnalyticsCalc {

    // "De cada 100 X, Y". null si falta algún dato o no hay base
    static rate(part: number | null, total: number | null): number | null {
        if (part === null || total === null || total === 0) return null;
        return round((part / total) * 100, 2);
    }

    static comparedRate(part: TComparedValue, total: TComparedValue): TComparedValue {
        return {
            current: this.rate(part.current, total.current),
            previous: this.rate(part.previous, total.previous)
        };
    }

    // --- Search Console ---

    // Suma filas: CTR = clics / impresiones; posición media ponderada por impresiones (como Search Console)
    static searchTotals(rows: TGSCRow[]): TSearchTotals {
        let impressions = 0, clicks = 0, weightedPosition = 0;

        rows.forEach(row => {
            impressions += row.impressions ?? 0;
            clicks += row.clicks ?? 0;
            weightedPosition += (row.position ?? 0) * (row.impressions ?? 0);
        });

        return {
            impressions,
            clicks,
            ctr: this.rate(clicks, impressions),
            position: impressions > 0 ? round(weightedPosition / impressions, 1) : null
        };
    }

    static compareSearchTotals(current: TSearchTotals, previous: TSearchTotals | null): TComparedSearchTotals {
        return {
            impressions: { current: current.impressions, previous: previous?.impressions ?? null },
            clicks: { current: current.clicks, previous: previous?.clicks ?? null },
            ctr: { current: current.ctr, previous: previous?.ctr ?? null },
            position: { current: current.position, previous: previous?.position ?? null }
        };
    }

    // Filas por día (keys[0] = YYYY-MM-DD) agrupadas en los buckets (días o meses `YYYY-MM`)
    static searchSeries(rows: TGSCRow[], buckets: TBuckets) {
        const byBucket = new Map<string, TGSCRow[]>();
        const keyLength = buckets.keys[0]?.length ?? 10;

        rows.forEach(row => {
            const key = (row.keys?.[0] ?? "").slice(0, keyLength);
            byBucket.set(key, [...(byBucket.get(key) ?? []), row]);
        });

        const totals = buckets.keys.map(key => this.searchTotals(byBucket.get(key) ?? []));

        return {
            labels: buckets.labels,
            impressions: totals.map(total => total.impressions),
            clicks: totals.map(total => total.clicks),
            ctr: totals.map(total => total.ctr),
            position: totals.map(total => total.position)
        };
    }

    // Búsquedas que más ganaron y más perdieron clics (desempate: impresiones). Se ignoran las que
    // tienen menos de `minImpressions` en los dos periodos: con tan pocos datos el cambio es ruido
    static queryMovers(current: TGSCRow[], previous: TGSCRow[], limit = 10, minImpressions = MOVERS_MIN_IMPRESSIONS) {
        const index = (rows: TGSCRow[]) => new Map(rows.map(row => [row.keys?.[0] ?? "", row]));
        const now = index(current);
        const before = index(previous);

        const movers: (TSearchQueryMover & { clicksDelta: number, impressionsDelta: number })[] = [];

        new Set([...now.keys(), ...before.keys()]).forEach(query => {
            if (!query) return;

            const a = { impressions: now.get(query)?.impressions ?? 0, clicks: now.get(query)?.clicks ?? 0 };
            const b = { impressions: before.get(query)?.impressions ?? 0, clicks: before.get(query)?.clicks ?? 0 };

            if (a.impressions < minImpressions && b.impressions < minImpressions) return;

            movers.push({ query, current: a, previous: b, clicksDelta: a.clicks - b.clicks, impressionsDelta: a.impressions - b.impressions });
        });

        const strip = ({ query, current, previous }: TSearchQueryMover) => ({ query, current, previous });
        const byChange = (x: typeof movers[number], y: typeof movers[number]) =>
            y.clicksDelta - x.clicksDelta || y.impressionsDelta - x.impressionsDelta;

        const sorted = movers.filter(m => m.clicksDelta !== 0 || m.impressionsDelta !== 0).sort(byChange);

        return {
            rising: sorted.filter(m => m.clicksDelta > 0 || (m.clicksDelta === 0 && m.impressionsDelta > 0)).slice(0, limit).map(strip),
            falling: sorted.filter(m => m.clicksDelta < 0 || (m.clicksDelta === 0 && m.impressionsDelta < 0)).reverse().slice(0, limit).map(strip)
        };
    }

    // --- Secciones del sitio ---

    // Sección de una ruta: la de prefijo más largo. "/" solo agrupa la portada, no todo el sitio.
    // "/productos" agrupa "/productos" y "/productos/…", pero no "/productos-nuevos"
    static sectionOf(path: string, sections: { name: string, pathPrefix: string }[]): string | null {
        const clean = path.split(/[?#]/)[0] || "/";
        let match: { name: string, pathPrefix: string } | null = null;

        sections.forEach(section => {
            const prefix = section.pathPrefix.length > 1 ? section.pathPrefix.replace(/\/+$/, "") : section.pathPrefix;
            const fits = prefix === "/" ? clean === "/" : clean === prefix || clean.startsWith(`${prefix}/`);

            if (fits && (!match || prefix.length > match.pathPrefix.length)) match = { name: section.name, pathPrefix: prefix };
        });

        return (match as { name: string } | null)?.name ?? null;
    }

    // Vistas por sección, de más a menos. Las rutas sin sección se juntan en `null`
    static viewsBySection(pages: { path: string, views: number }[], sections: { name: string, pathPrefix: string }[]) {
        const totals = new Map<string | null, number>();

        pages.forEach(page => {
            const section = this.sectionOf(page.path, sections);
            totals.set(section, (totals.get(section) ?? 0) + page.views);
        });

        return [...totals.entries()]
            .sort((a, b) => b[1] - a[1])
            .map(([section, views]) => ({ section, views }));
    }

    // --- Embudo ---

    // Porcentaje de un paso al siguiente; el primero no tiene
    static funnelRates(steps: { step: string, people: number }[]) {
        return steps.map((step, i) => ({
            ...step,
            rate: i === 0 ? null : this.rate(step.people, steps[i - 1].people)
        }));
    }
}
