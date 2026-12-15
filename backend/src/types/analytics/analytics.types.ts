import { DataSourceStatus } from "../enums/company/dataSource.enums"

export type TGranularity = "hour" | "day" | "month"

// Fechas YYYY-MM-DD, inclusivas, en la zona horaria de la analítica
export type TDateRange = {
    start: string,
    end: string
}

export type TPeriodRange = TDateRange & {
    gaDim: "hour" | "date" | "yearMonth",
    gran: TGranularity
}

export type TBuckets = {
    keys: string[],
    labels: string[]
}

export type TSourceStatus = DataSourceStatus

export type TSourcesStatus = {
    ga4: TSourceStatus,
    gsc: TSourceStatus,
    posthog: TSourceStatus
}

// `null` = la fuente está apagada, falló o el periodo no se compara
export type TComparedValue = {
    current: number | null,
    previous: number | null
}

// --- Google Analytics ---

export type TGARow = {
    dimensionValues?: { value: string }[],
    metricValues?: { value: string }[]
}

export type TGAReport = {
    rows?: TGARow[]
}

export type TGASummary = {
    sessions: TComparedValue,
    contacts: TComparedValue
}

// --- Respuestas ---

export type TSummaryResponse = {
    period: string,
    range: TDateRange,
    previousRange: TDateRange | null,
    sources: TSourcesStatus,
    partial: boolean,
    visits: TComparedValue,
    contacts: TComparedValue,
    contactRate: TComparedValue,
    gscDataUntil: string | null,
    search: {
        impressions: TComparedValue,
        clicks: TComparedValue
    } | null
}

export type TDataSourceTestResult = {
    status: DataSourceStatus,
    lastError: string | null,
    lastTestedAt: Date | null
}

// --- Search Console ---

export type TGSCRow = {
    keys?: string[],
    clicks?: number,
    impressions?: number,
    ctr?: number,
    position?: number
}

export type TSearchTotals = {
    impressions: number,
    clicks: number,
    // "De cada 100 que te vieron, entraron"
    ctr: number | null,
    position: number | null
}

export type TComparedSearchTotals = {
    impressions: TComparedValue,
    clicks: TComparedValue,
    ctr: TComparedValue,
    position: TComparedValue
}

export type TSearchQueryRow = {
    query: string,
    impressions: number,
    clicks: number
}

export type TSearchQueryMover = {
    query: string,
    current: { impressions: number, clicks: number },
    previous: { impressions: number, clicks: number }
}

export type TSearchResponse = {
    period: string,
    range: TDateRange,
    previousRange: TDateRange | null,
    sources: TSourcesStatus,
    partial: boolean,
    // Última fecha con datos de Search Console (llegan con 2 o 3 días de retraso)
    gscDataUntil: string | null,
    totals: TComparedSearchTotals | null,
    series: {
        labels: string[],
        impressions: number[],
        clicks: number[],
        ctr: (number | null)[],
        position: (number | null)[]
    } | null,
    queries: {
        all: TSearchQueryRow[],
        rising: TSearchQueryMover[] | null,
        falling: TSearchQueryMover[] | null
    } | null,
    topPages: { page: string, clicks: number, impressions: number }[] | null
}

// --- Google Analytics por pantalla ---

export type TLabelValue = {
    labels: string[],
    data: number[]
}

export type TGAVisits = {
    series: { sessions: number[], users: number[] },
    sessions: TComparedValue,
    users: TComparedValue,
    engagedSessions: TComparedValue,
    engagementSeconds: TComparedValue,
    activeUsers: TComparedValue,
    channels: TLabelValue,
    cities: TLabelValue,
    devices: TLabelValue,
    pages: { path: string, views: number }[]
}

export type TGAContacts = {
    sessions: TComparedValue,
    // Personas distintas que dispararon al menos un evento de contacto
    people: TComparedValue,
    byEvent: Record<string, TComparedValue>,
    seriesByEvent: Record<string, number[]>,
    bySource: TLabelValue
}

export type TGAFunnelStep = {
    step: string,
    people: number
}

export type TGABlog = {
    views: TComparedValue,
    series: number[],
    topArticles: { title: string, path: string, views: number }[],
    sources: TLabelValue
}

export type TScreenBase = {
    period: string,
    range: TDateRange,
    previousRange: TDateRange | null,
    sources: TSourcesStatus,
    partial: boolean
}

export type TVisitsResponse = TScreenBase & {
    series: { labels: string[], sessions: number[], users: number[] } | null,
    visits: TComparedValue,
    people: TComparedValue,
    // Porcentaje de visitas con interacción (más de 10 s, 2 páginas o un evento clave)
    engagementRate: TComparedValue,
    // Segundos de interacción promedio por persona
    engagementTime: TComparedValue,
    channels: TLabelValue | null,
    cities: TLabelValue | null,
    devices: TLabelValue | null,
    topPages: { path: string, section: string | null, views: number }[] | null,
    sections: { section: string, views: number }[] | null
}

export type TContactsResponse = TScreenBase & {
    contacts: TComparedValue,
    people: TComparedValue,
    contactRate: TComparedValue,
    byChannel: { channel: string, label: string, contacts: TComparedValue }[] | null,
    series: { labels: string[], byChannel: Record<string, number[]> } | null,
    bySource: TLabelValue | null,
    // `rate` = porcentaje que pasó del paso anterior a este
    funnel: { step: string, people: number, rate: number | null }[] | null
}

export type TBlogResponse = TScreenBase & {
    views: TComparedValue,
    series: { labels: string[], views: number[] } | null,
    topArticles: { title: string, path: string, views: number }[] | null,
    // De dónde llegan las visitas que entran por el blog
    trafficSources: TLabelValue | null
}

export type TRealtimeResponse = {
    sources: TSourcesStatus,
    partial: boolean,
    activeUsers: number | null
}

export type TConversionCountResult = {
    range: TDateRange,
    eventName: string,
    events: number,
    people: number
}
