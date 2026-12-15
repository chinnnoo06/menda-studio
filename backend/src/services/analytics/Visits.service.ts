import { GoogleAnalyticsRepository } from "../../repositories/analytics/GoogleAnalytics.repository";
import { SiteSectionRepository } from "../../repositories/company/SiteSection.repository";
import { AnalyticsPeriod, AnalyticsScreen } from "../../types/enums/analytics.enums";
import { DataSourceStatus, DataSourceType } from "../../types/enums/company/dataSource.enums";
import { TComparedValue, TVisitsResponse } from "../../types/analytics/analytics.types";
import { buildBuckets, periodRange, previousRange } from "../../utils/periods";
import { AnalyticsCache } from "./AnalyticsCache.service";
import { AnalyticsCalc } from "./AnalyticsCalc.service";
import { AnalyticsSourceService } from "./AnalyticsSource.service";

const EMPTY = { current: null, previous: null };
const TOP_PAGES = 10;

export class VisitsService {

    static async getVisits(companyId: number, period: AnalyticsPeriod): Promise<TVisitsResponse> {
        return AnalyticsCache.get(
            AnalyticsCache.key(companyId, AnalyticsScreen.VISITS, period),
            AnalyticsCache.ttl(period),
            () => this.buildVisits(companyId, period)
        );
    }

    private static async buildVisits(companyId: number, period: AnalyticsPeriod): Promise<TVisitsResponse> {
        const range = periodRange(period);
        const previous = previousRange(period, range);
        const buckets = buildBuckets(range.start, range.end, range.gran);

        const [sources, sections] = await Promise.all([
            AnalyticsSourceService.getActiveSources(companyId),
            SiteSectionRepository.findByCompanyId(companyId)
        ]);

        const ga4 = await AnalyticsSourceService.read(sources[DataSourceType.GA4], "GA4 visits",
            propertyId => GoogleAnalyticsRepository.getVisits(propertyId, range, previous, buckets));

        const data = ga4.data;
        const ratio = (part: TComparedValue, total: TComparedValue, factor: number): TComparedValue => {
            const calc = (a: number | null, b: number | null) =>
                a === null || b === null || b === 0 ? null : Math.round((a / b) * factor * 100) / 100;
            return { current: calc(part.current, total.current), previous: calc(part.previous, total.previous) };
        };

        return {
            period,
            range: { start: range.start, end: range.end },
            previousRange: previous,
            sources: {
                ga4: ga4.status,
                gsc: AnalyticsSourceService.savedStatus(sources[DataSourceType.GSC]),
                posthog: DataSourceStatus.OFF
            },
            partial: ga4.status === DataSourceStatus.ERROR,
            series: data ? { labels: buckets.labels, ...data.series } : null,
            visits: data?.sessions ?? EMPTY,
            people: data?.users ?? EMPTY,
            engagementRate: data ? AnalyticsCalc.comparedRate(data.engagedSessions, data.sessions) : EMPTY,
            engagementTime: data ? ratio(data.engagementSeconds, data.activeUsers, 1) : EMPTY,
            channels: data?.channels ?? null,
            cities: data?.cities ?? null,
            devices: data?.devices ?? null,
            topPages: data
                ? data.pages.slice(0, TOP_PAGES).map(page => ({ ...page, section: AnalyticsCalc.sectionOf(page.path, sections) }))
                : null,
            sections: data
                ? AnalyticsCalc.viewsBySection(data.pages, sections).filter((row): row is { section: string, views: number } => row.section !== null)
                : null
        };
    }
}
