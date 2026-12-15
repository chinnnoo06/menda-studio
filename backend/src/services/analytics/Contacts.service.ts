import { GoogleAnalyticsRepository } from "../../repositories/analytics/GoogleAnalytics.repository";
import { ConversionDefinitionRepository } from "../../repositories/company/ConversionDefinition.repository";
import { SiteSectionRepository } from "../../repositories/company/SiteSection.repository";
import { AnalyticsPeriod, AnalyticsScreen } from "../../types/enums/analytics.enums";
import { ConversionSource } from "../../types/enums/company/conversionDefinition.enums";
import { DataSourceStatus, DataSourceType } from "../../types/enums/company/dataSource.enums";
import { TComparedValue, TContactsResponse, TDateRange, TGAFunnelStep } from "../../types/analytics/analytics.types";
import { buildBuckets, periodRange, previousRange } from "../../utils/periods";
import { AnalyticsCache } from "./AnalyticsCache.service";
import { AnalyticsCalc } from "./AnalyticsCalc.service";
import { AnalyticsSourceService } from "./AnalyticsSource.service";

const EMPTY = { current: null, previous: null };

const sum = (values: TComparedValue[]): TComparedValue => ({
    current: values.reduce<number | null>((total, value) => value.current === null ? total : (total ?? 0) + value.current, null),
    previous: values.reduce<number | null>((total, value) => value.previous === null ? total : (total ?? 0) + value.previous, null)
});

export class ContactsService {

    static async getContacts(companyId: number, period: AnalyticsPeriod): Promise<TContactsResponse> {
        return AnalyticsCache.get(
            AnalyticsCache.key(companyId, AnalyticsScreen.CONTACTS, period),
            AnalyticsCache.ttl(period),
            () => this.buildContacts(companyId, period)
        );
    }

    private static async buildContacts(companyId: number, period: AnalyticsPeriod): Promise<TContactsResponse> {
        const range = periodRange(period);
        const previous = previousRange(period, range);
        const buckets = buildBuckets(range.start, range.end, range.gran);

        const [sources, conversions, sections] = await Promise.all([
            AnalyticsSourceService.getActiveSources(companyId),
            ConversionDefinitionRepository.findActiveByCompanyAndSource(companyId, ConversionSource.GA4),
            SiteSectionRepository.findByCompanyId(companyId)
        ]);

        const contactEvents = conversions.map(conversion => conversion.rule);
        const interestPrefixes = sections.filter(section => section.countsAsInterest).map(section => section.pathPrefix);

        // Sin contactos configurados no hay nada que medir: se responde como fuente apagada
        const ga4Source = contactEvents.length ? sources[DataSourceType.GA4] : null;

        const ga4 = await AnalyticsSourceService.read(ga4Source, "GA4 contacts", async propertyId => {
            const [contacts, funnel] = await Promise.all([
                GoogleAnalyticsRepository.getContacts(propertyId, range, previous, buckets, contactEvents),
                this.getFunnel(propertyId, companyId, range, interestPrefixes, contactEvents)
            ]);
            return { ...contacts, funnel };
        });

        const data = ga4.data;
        const byChannel = data
            ? conversions.map(conversion => ({
                channel: conversion.channel,
                label: conversion.label,
                contacts: data.byEvent[conversion.rule]
            }))
            : null;
        const contacts = byChannel ? sum(byChannel.map(channel => channel.contacts)) : EMPTY;

        return {
            period,
            range: { start: range.start, end: range.end },
            previousRange: previous,
            sources: {
                ga4: ga4Source ? ga4.status : AnalyticsSourceService.savedStatus(sources[DataSourceType.GA4]),
                gsc: AnalyticsSourceService.savedStatus(sources[DataSourceType.GSC]),
                posthog: DataSourceStatus.OFF
            },
            partial: ga4.status === DataSourceStatus.ERROR,
            contacts,
            people: data?.people ?? EMPTY,
            contactRate: data ? AnalyticsCalc.comparedRate(contacts, data.sessions) : EMPTY,
            byChannel,
            series: data
                ? {
                    labels: buckets.labels,
                    byChannel: Object.fromEntries(conversions.map(conversion => [conversion.channel, data.seriesByEvent[conversion.rule]]))
                }
                : null,
            bySource: data?.bySource ?? null,
            funnel: data?.funnel ? AnalyticsCalc.funnelRates(data.funnel) : null
        };
    }

    // El embudo usa la API alfa de GA4: si falla, el resto de la pantalla sigue (funnel = null)
    private static async getFunnel(propertyId: string, companyId: number, range: TDateRange, interestPrefixes: string[], contactEvents: string[]): Promise<TGAFunnelStep[] | null> {
        try {
            return await GoogleAnalyticsRepository.getFunnel(propertyId, range, interestPrefixes, contactEvents);
        } catch (error) {
            console.error(`GA4 funnel (empresa ${companyId}):`, error instanceof Error ? error.message : error);
            return null;
        }
    }
}
