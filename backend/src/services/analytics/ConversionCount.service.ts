import ConversionDefinition from "../../models/company/ConversionDefinition";
import { hasGoogleCredentials } from "../../config/google";
import { GoogleAnalyticsRepository } from "../../repositories/analytics/GoogleAnalytics.repository";
import { DataSourceRepository } from "../../repositories/company/DataSource.repository";
import { AnalyticsPeriod } from "../../types/enums/analytics.enums";
import { ConversionSource } from "../../types/enums/company/conversionDefinition.enums";
import { DataSourceStatus, DataSourceType } from "../../types/enums/company/dataSource.enums";
import { TConversionCountResult } from "../../types/analytics/analytics.types";
import { HttpError } from "../../utils/error";
import { periodRange } from "../../utils/periods";
import { AnalyticsSourceService } from "./AnalyticsSource.service";
import { DataSourceTestService } from "./DataSourceTest.service";

export class ConversionCountService {

    // "Ver conteo de los últimos 30 días": para que el admin compruebe que el evento sí llega a GA4.
    // Sin caché: se usa mientras se configura
    static async getLast30DaysCount(conversion: ConversionDefinition): Promise<TConversionCountResult> {
        if (conversion.source !== ConversionSource.GA4) {
            throw new HttpError(400, "Por ahora solo se cuentan contactos de GA4")
        }

        const ga4 = await DataSourceRepository.findByCompanyAndType(conversion.companyId, DataSourceType.GA4)

        if (!ga4 || ga4.status === DataSourceStatus.OFF) {
            throw new HttpError(409, "Conecta primero Google Analytics de esta empresa")
        }
        if (!hasGoogleCredentials()) throw new HttpError(500, "Faltan las credenciales de Google en el servidor")

        const range = periodRange(AnalyticsPeriod.LAST_30_DAYS)

        try {
            const count = await GoogleAnalyticsRepository.getEventCount(ga4.identifier, range, conversion.rule)
            return { range: { start: range.start, end: range.end }, eventName: conversion.rule, ...count }
        } catch (error) {
            console.error(`Conteo de conversión ${conversion.id}:`, error instanceof Error ? error.message : error)
            if (DataSourceTestService.isApiDisabled(error)) throw new HttpError(502, DataSourceTestService.apiDisabledMessage(DataSourceType.GA4))
            throw new HttpError(502, DataSourceTestService.errorMessage(DataSourceType.GA4, AnalyticsSourceService.httpStatusOf(error)))
        }
    }
}
