import { GoogleAnalyticsRepository } from "../../repositories/analytics/GoogleAnalytics.repository";
import { ConversionDefinitionRepository } from "../../repositories/company/ConversionDefinition.repository";
import { AnalyticsPeriod, AnalyticsScreen } from "../../types/enums/analytics.enums";
import { ConversionSource } from "../../types/enums/company/conversionDefinition.enums";
import { DataSourceStatus, DataSourceType } from "../../types/enums/company/dataSource.enums";
import { TSummaryResponse } from "../../types/analytics/analytics.types";
import { periodRange, previousRange } from "../../utils/periods";
import { AnalyticsCache } from "./AnalyticsCache.service";
import { AnalyticsCalc } from "./AnalyticsCalc.service";
import { AnalyticsSourceService } from "./AnalyticsSource.service";
import { SearchService } from "./Search.service";

const EMPTY = { current: null, previous: null };

export class SummaryService {

    static async getSummary(companyId: number, period: AnalyticsPeriod): Promise<TSummaryResponse> {
        return AnalyticsCache.get(
            AnalyticsCache.key(companyId, AnalyticsScreen.SUMMARY, period),
            AnalyticsCache.ttl(period),
            () => this.buildSummary(companyId, period)
        );
    }

    private static async buildSummary(companyId: number, period: AnalyticsPeriod): Promise<TSummaryResponse> {
        const range = periodRange(period);
        const previous = previousRange(period, range);

        const [sources, conversions] = await Promise.all([
            AnalyticsSourceService.getActiveSources(companyId),
            ConversionDefinitionRepository.findActiveByCompanyAndSource(companyId, ConversionSource.GA4)
        ]);

        const contactEvents = conversions.map(conversion => conversion.rule);

        const [ga4, gsc] = await Promise.all([
            AnalyticsSourceService.read(sources[DataSourceType.GA4], "GA4 summary",
                propertyId => GoogleAnalyticsRepository.getSummary(propertyId, range, previous, contactEvents)),
            AnalyticsSourceService.read(sources[DataSourceType.GSC], "Search Console summary",
                siteUrl => SearchService.getTotals(siteUrl, range, previous))
        ]);

        const visits = ga4.data?.sessions ?? EMPTY;
        const contacts = ga4.data?.contacts ?? EMPTY;

        const status = {
            ga4: ga4.status,
            gsc: gsc.status,
            posthog: DataSourceStatus.OFF
        };

        return {
            period,
            range: { start: range.start, end: range.end },
            previousRange: previous,
            sources: status,
            partial: Object.values(status).includes(DataSourceStatus.ERROR),
            visits,
            contacts,
            contactRate: AnalyticsCalc.comparedRate(contacts, visits),
            gscDataUntil: gsc.data?.dataUntil ?? null,
            search: gsc.data
                ? { impressions: gsc.data.totals.impressions, clicks: gsc.data.totals.clicks }
                : null
        };
    }
}
