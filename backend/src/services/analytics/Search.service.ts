import { SearchConsoleRepository } from "../../repositories/analytics/SearchConsole.repository";
import { AnalyticsPeriod, AnalyticsScreen } from "../../types/enums/analytics.enums";
import { DataSourceStatus, DataSourceType } from "../../types/enums/company/dataSource.enums";
import { TDateRange, TSearchResponse } from "../../types/analytics/analytics.types";
import { addDays, buildBuckets, isoDay, periodRange, previousRange, todayInTimezone } from "../../utils/periods";
import { AnalyticsCache } from "./AnalyticsCache.service";
import { AnalyticsCalc } from "./AnalyticsCalc.service";
import { AnalyticsSourceService } from "./AnalyticsSource.service";

// Search Console guarda unos 16 meses y publica con 2 o 3 días de retraso
const DATA_UNTIL_LOOKBACK_DAYS = 16;
const ALL_QUERIES_LIMIT = 50;
const MOVERS_ROW_LIMIT = 1000;
const TOP_PAGES_LIMIT = 10;

export class SearchService {

    static async getSearch(companyId: number, period: AnalyticsPeriod): Promise<TSearchResponse> {
        return AnalyticsCache.get(
            AnalyticsCache.key(companyId, AnalyticsScreen.SEARCH, period),
            AnalyticsCache.ttl(period),
            () => this.buildSearch(companyId, period)
        );
    }

    // Última fecha con datos (YYYY-MM-DD); null si no hay datos en las últimas semanas
    static async getDataUntil(identifier: string): Promise<string | null> {
        const today = todayInTimezone();
        const rows = await SearchConsoleRepository.query(identifier,
            { start: isoDay(addDays(today, -DATA_UNTIL_LOOKBACK_DAYS)), end: isoDay(today) },
            { dimensions: ["date"], rowLimit: DATA_UNTIL_LOOKBACK_DAYS + 1 });

        return rows.map(row => row.keys?.[0] ?? "").filter(Boolean).sort().pop() ?? null;
    }

    // Impresiones y clics del rango y del anterior, más la fecha de corte. Lo usa también el resumen
    static async getTotals(identifier: string, range: TDateRange, previous: TDateRange | null) {
        const [current, before, dataUntil] = await Promise.all([
            SearchConsoleRepository.query(identifier, range),
            previous ? SearchConsoleRepository.query(identifier, previous) : Promise.resolve(null),
            this.getDataUntil(identifier)
        ]);

        return {
            totals: AnalyticsCalc.compareSearchTotals(
                AnalyticsCalc.searchTotals(current),
                before ? AnalyticsCalc.searchTotals(before) : null
            ),
            dataUntil
        };
    }

    private static async buildSearch(companyId: number, period: AnalyticsPeriod): Promise<TSearchResponse> {
        const range = periodRange(period);
        const previous = previousRange(period, range);

        // Search Console no tiene horas: "hoy" es un solo día
        const buckets = buildBuckets(range.start, range.end, range.gran === "month" ? "month" : "day");

        const sources = await AnalyticsSourceService.getActiveSources(companyId);

        const gsc = await AnalyticsSourceService.read(sources[DataSourceType.GSC], "Search Console search", async identifier => {
            const [summary, byDate, queries, previousQueries, pages] = await Promise.all([
                this.getTotals(identifier, range, previous),
                SearchConsoleRepository.query(identifier, range, { dimensions: ["date"], rowLimit: 600 }),
                SearchConsoleRepository.query(identifier, range, { dimensions: ["query"], rowLimit: MOVERS_ROW_LIMIT }),
                previous ? SearchConsoleRepository.query(identifier, previous, { dimensions: ["query"], rowLimit: MOVERS_ROW_LIMIT }) : Promise.resolve(null),
                SearchConsoleRepository.query(identifier, range, { dimensions: ["page"], rowLimit: TOP_PAGES_LIMIT })
            ]);

            const movers = previousQueries ? AnalyticsCalc.queryMovers(queries, previousQueries) : null;

            return {
                ...summary,
                series: AnalyticsCalc.searchSeries(byDate, buckets),
                queries: {
                    // Search Console ya las devuelve ordenadas por clics
                    all: queries.slice(0, ALL_QUERIES_LIMIT).map(row => ({
                        query: row.keys?.[0] ?? "",
                        impressions: row.impressions ?? 0,
                        clicks: row.clicks ?? 0
                    })),
                    rising: movers?.rising ?? null,
                    falling: movers?.falling ?? null
                },
                topPages: pages.map(row => ({ page: row.keys?.[0] ?? "", clicks: row.clicks ?? 0, impressions: row.impressions ?? 0 }))
            };
        });

        return {
            period,
            range: { start: range.start, end: range.end },
            previousRange: previous,
            // Esta pantalla solo consulta Search Console; GA4 lleva su estado guardado
            sources: {
                ga4: AnalyticsSourceService.savedStatus(sources[DataSourceType.GA4]),
                gsc: gsc.status,
                posthog: DataSourceStatus.OFF
            },
            partial: gsc.status === DataSourceStatus.ERROR,
            gscDataUntil: gsc.data?.dataUntil ?? null,
            totals: gsc.data?.totals ?? null,
            series: gsc.data?.series ?? null,
            queries: gsc.data?.queries ?? null,
            topPages: gsc.data?.topPages ?? null
        };
    }
}
