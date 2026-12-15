import { GoogleAnalyticsRepository } from "../../repositories/analytics/GoogleAnalytics.repository";
import { AnalyticsScreen } from "../../types/enums/analytics.enums";
import { DataSourceStatus, DataSourceType } from "../../types/enums/company/dataSource.enums";
import { TRealtimeResponse } from "../../types/analytics/analytics.types";
import { AnalyticsCache } from "./AnalyticsCache.service";
import { AnalyticsSourceService } from "./AnalyticsSource.service";

// Cambia cada minuto: caché corta, solo para no repetir la consulta si varias pestañas preguntan a la vez
const TTL_REALTIME = 60 * 1000;

export class RealtimeService {

    static async getRealtime(companyId: number): Promise<TRealtimeResponse> {
        return AnalyticsCache.get(
            AnalyticsCache.key(companyId, AnalyticsScreen.REALTIME, null),
            TTL_REALTIME,
            () => this.buildRealtime(companyId)
        );
    }

    private static async buildRealtime(companyId: number): Promise<TRealtimeResponse> {
        const sources = await AnalyticsSourceService.getActiveSources(companyId);

        const ga4 = await AnalyticsSourceService.read(sources[DataSourceType.GA4], "GA4 realtime",
            propertyId => GoogleAnalyticsRepository.getRealtimeUsers(propertyId));

        return {
            sources: {
                ga4: ga4.status,
                gsc: AnalyticsSourceService.savedStatus(sources[DataSourceType.GSC]),
                posthog: DataSourceStatus.OFF
            },
            partial: ga4.status === DataSourceStatus.ERROR,
            activeUsers: ga4.data
        };
    }
}
