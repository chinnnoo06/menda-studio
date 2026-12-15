import Company from "../../models/company/Company";
import { GoogleAnalyticsRepository } from "../../repositories/analytics/GoogleAnalytics.repository";
import { SiteSectionRepository } from "../../repositories/company/SiteSection.repository";
import { AnalyticsPeriod, AnalyticsScreen } from "../../types/enums/analytics.enums";
import { DataSourceStatus, DataSourceType } from "../../types/enums/company/dataSource.enums";
import { TBlogResponse } from "../../types/analytics/analytics.types";
import { HttpError } from "../../utils/error";
import { buildBuckets, periodRange, previousRange } from "../../utils/periods";
import { AnalyticsCache } from "./AnalyticsCache.service";
import { AnalyticsSourceService } from "./AnalyticsSource.service";

const EMPTY = { current: null, previous: null };

// El blog es la sección cuyo pathPrefix empieza con /blog; si no hay, /blog
const DEFAULT_BLOG_PREFIX = "/blog";

export class BlogService {

    static async getBlog(company: Company, period: AnalyticsPeriod): Promise<TBlogResponse> {
        if (!company.hasBlog) throw new HttpError(404, "Esta empresa no tiene blog");

        return AnalyticsCache.get(
            AnalyticsCache.key(company.id, AnalyticsScreen.BLOG, period),
            AnalyticsCache.ttl(period),
            () => this.buildBlog(company.id, period)
        );
    }

    private static async buildBlog(companyId: number, period: AnalyticsPeriod): Promise<TBlogResponse> {
        const range = periodRange(period);
        const previous = previousRange(period, range);
        const buckets = buildBuckets(range.start, range.end, range.gran);

        const [sources, sections] = await Promise.all([
            AnalyticsSourceService.getActiveSources(companyId),
            SiteSectionRepository.findByCompanyId(companyId)
        ]);

        const prefix = sections.find(section => section.pathPrefix.startsWith("/blog"))?.pathPrefix.replace(/\/+$/, "") || DEFAULT_BLOG_PREFIX;

        const ga4 = await AnalyticsSourceService.read(sources[DataSourceType.GA4], "GA4 blog",
            propertyId => GoogleAnalyticsRepository.getBlog(propertyId, range, previous, buckets, prefix));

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
            views: ga4.data?.views ?? EMPTY,
            series: ga4.data ? { labels: buckets.labels, views: ga4.data.series } : null,
            topArticles: ga4.data?.topArticles ?? null,
            trafficSources: ga4.data?.sources ?? null
        };
    }
}
