import { getGoogleClient } from "../../config/google";
import { HttpError } from "../../utils/error";
import { alignToBuckets, gaKey } from "../../utils/periods";
import { TBuckets, TComparedValue, TDateRange, TGABlog, TGAContacts, TGAFunnelStep, TGAReport, TGARow, TGASummary, TGAVisits, TLabelValue, TPeriodRange } from "../../types/analytics/analytics.types";

const API = "https://analyticsdata.googleapis.com/v1beta";

// El reporte de embudos solo existe en la versión alfa de la API. Si cambia, se ajusta aquí
const API_ALPHA = "https://analyticsdata.googleapis.com/v1alpha";

const TIMEOUT = 25000;

// Nombres de los rangos cuando un reporte compara contra el periodo anterior
const CURRENT = "current";
const PREVIOUS = "previous";

const dim = (row: TGARow, i = 0) => row.dimensionValues?.[i]?.value ?? "";
const metric = (row: TGARow, i = 0) => Number(row.metricValues?.[i]?.value ?? 0);
const rowsOf = (report?: TGAReport) => report?.rows ?? [];

export class GoogleAnalyticsRepository {

    // Acepta "492445778" o "properties/492445778"
    static normalizePropertyId(identifier: string) {
        return identifier.trim().replace(/^properties\//, "");
    }

    private static client() {
        const client = getGoogleClient();
        if (!client) throw new HttpError(500, "Faltan las credenciales de Google en el servidor");
        return client;
    }

    private static async request<T>(propertyId: string, method: string, data: object, timeout = TIMEOUT, api = API) {
        const res = await this.client().request<T>({
            url: `${api}/properties/${this.normalizePropertyId(propertyId)}:${method}`,
            method: "POST",
            data,
            timeout
        });

        return res.data;
    }

    // GA4 acepta hasta 5 reportes por lote
    static async batchRunReports(propertyId: string, requests: object[]) {
        const data = await this.request<{ reports?: TGAReport[] }>(propertyId, "batchRunReports", { requests });
        return data.reports ?? [];
    }

    // Rango actual y, si hay, el anterior. Con dos rangos GA4 agrega la dimensión `dateRange` al final
    private static dateRanges(range: TDateRange, previous: TDateRange | null) {
        const ranges = [{ startDate: range.start, endDate: range.end, name: CURRENT }];
        if (previous) ranges.push({ startDate: previous.start, endDate: previous.end, name: PREVIOUS });
        return ranges;
    }

    // Total de la primera métrica en cada rango. Sin filas = 0 (GA4 omite los rangos vacíos)
    private static compared(report: TGAReport | undefined, hasPrevious: boolean): TComparedValue {
        const rows = rowsOf(report);

        if (!hasPrevious) return { current: rows.reduce((sum, row) => sum + metric(row), 0), previous: null };

        const total = (name: string) => rows
            .filter(row => dim(row, (row.dimensionValues?.length ?? 1) - 1) === name)
            .reduce((sum, row) => sum + metric(row), 0);

        return { current: total(CURRENT), previous: total(PREVIOUS) };
    }

    // Por llave (primera dimensión): actual y anterior
    private static comparedByKey(report: TGAReport | undefined, hasPrevious: boolean) {
        const values = new Map<string, TComparedValue>();

        rowsOf(report).forEach(row => {
            const key = dim(row, 0);
            const entry = values.get(key) ?? { current: 0, previous: hasPrevious ? 0 : null };
            const isPrevious = hasPrevious && dim(row, (row.dimensionValues?.length ?? 1) - 1) === PREVIOUS;

            if (isPrevious) entry.previous = (entry.previous ?? 0) + metric(row);
            else entry.current = (entry.current ?? 0) + metric(row);

            values.set(key, entry);
        });

        return values;
    }

    // Primera dimensión = tiempo (gaDim); segunda (opcional) = una llave. Devuelve una serie por llave
    private static seriesByKey(report: TGAReport | undefined, range: TPeriodRange, buckets: TBuckets, metricIndex = 0) {
        const maps = new Map<string, Map<string, number>>();

        rowsOf(report).forEach(row => {
            const key = dim(row, 1);
            const map = maps.get(key) ?? new Map<string, number>();
            const bucket = gaKey(dim(row, 0), range.gran);
            map.set(bucket, (map.get(bucket) ?? 0) + metric(row, metricIndex));
            maps.set(key, map);
        });

        return new Map([...maps.entries()].map(([key, map]) => [key, alignToBuckets(map, buckets)]));
    }

    private static labelValue(report?: TGAReport): TLabelValue {
        const rows = rowsOf(report);
        return { labels: rows.map(row => dim(row)), data: rows.map(row => metric(row)) };
    }

    private static eventFilter(events: string[]) {
        return { filter: { fieldName: "eventName", inListFilter: { values: events } } };
    }

    private static beginsWith(fieldName: string, value: string) {
        return { filter: { fieldName, stringFilter: { matchType: "BEGINS_WITH", value } } };
    }

    static async testConnection(propertyId: string) {
        await this.request(propertyId, "runReport", {
            dateRanges: [{ startDate: "yesterday", endDate: "today" }],
            metrics: [{ name: "sessions" }],
            limit: 1
        }, 15000);
    }

    // Visitas (sesiones) y contactos (veces que se disparó cada evento clave), actual contra anterior
    static async getSummary(propertyId: string, range: TDateRange, previous: TDateRange | null, contactEvents: string[]): Promise<TGASummary> {
        const dateRanges = this.dateRanges(range, previous);
        const hasPrevious = previous !== null;

        const requests: object[] = [
            { dateRanges, metrics: [{ name: "sessions" }] }
        ];

        if (contactEvents.length) {
            requests.push({
                dateRanges,
                dimensions: [{ name: "eventName" }],
                metrics: [{ name: "eventCount" }],
                dimensionFilter: { filter: { fieldName: "eventName", inListFilter: { values: contactEvents } } }
            });
        }

        const [sessions, contacts] = await this.batchRunReports(propertyId, requests);

        return {
            sessions: this.compared(sessions, hasPrevious),
            contacts: contactEvents.length ? this.compared(contacts, hasPrevious) : { current: null, previous: null }
        };
    }

    // --- visits ---

    static async getVisits(propertyId: string, range: TPeriodRange, previous: TDateRange | null, buckets: TBuckets): Promise<TGAVisits> {
        const dateRanges = this.dateRanges(range, previous);
        const current = [{ startDate: range.start, endDate: range.end }];
        const hasPrevious = previous !== null;

        const [r1, r2] = await Promise.all([
            this.batchRunReports(propertyId, [
                {
                    dateRanges: current,
                    dimensions: [{ name: range.gaDim }],
                    metrics: [{ name: "sessions" }, { name: "totalUsers" }],
                    limit: 1000
                },
                {
                    dateRanges,
                    metrics: [
                        { name: "sessions" }, { name: "totalUsers" }, { name: "engagedSessions" },
                        { name: "userEngagementDuration" }, { name: "activeUsers" }
                    ]
                },
                {
                    dateRanges: current,
                    dimensions: [{ name: "sessionDefaultChannelGroup" }],
                    metrics: [{ name: "sessions" }],
                    orderBys: [{ metric: { metricName: "sessions" }, desc: true }]
                },
                {
                    dateRanges: current,
                    dimensions: [{ name: "city" }],
                    metrics: [{ name: "sessions" }],
                    orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
                    limit: 10
                },
                {
                    dateRanges: current,
                    dimensions: [{ name: "deviceCategory" }],
                    metrics: [{ name: "sessions" }],
                    orderBys: [{ metric: { metricName: "sessions" }, desc: true }]
                }
            ]),
            this.batchRunReports(propertyId, [
                {
                    dateRanges: current,
                    dimensions: [{ name: "pagePath" }],
                    metrics: [{ name: "screenPageViews" }],
                    orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
                    limit: 1000
                }
            ])
        ]);

        const sessionsSeries = new Map<string, number>();
        const usersSeries = new Map<string, number>();
        rowsOf(r1[0]).forEach(row => {
            const key = gaKey(dim(row), range.gran);
            sessionsSeries.set(key, metric(row, 0));
            usersSeries.set(key, metric(row, 1));
        });

        // Totales por rango: cada métrica en su columna
        const totals = (index: number): TComparedValue => {
            const rows = rowsOf(r1[1]);
            if (!hasPrevious) return { current: rows.reduce((sum, row) => sum + metric(row, index), 0), previous: null };
            const pick = (name: string) => rows.filter(row => dim(row, 0) === name).reduce((sum, row) => sum + metric(row, index), 0);
            return { current: pick(CURRENT), previous: pick(PREVIOUS) };
        };

        return {
            series: {
                sessions: alignToBuckets(sessionsSeries, buckets),
                users: alignToBuckets(usersSeries, buckets)
            },
            sessions: totals(0),
            users: totals(1),
            engagedSessions: totals(2),
            engagementSeconds: totals(3),
            activeUsers: totals(4),
            channels: this.labelValue(r1[2]),
            cities: this.labelValue(r1[3]),
            devices: this.labelValue(r1[4]),
            pages: rowsOf(r2[0]).map(row => ({ path: dim(row), views: metric(row) }))
        };
    }

    // --- contacts ---

    static async getContacts(propertyId: string, range: TPeriodRange, previous: TDateRange | null, buckets: TBuckets, contactEvents: string[]): Promise<TGAContacts> {
        const dateRanges = this.dateRanges(range, previous);
        const current = [{ startDate: range.start, endDate: range.end }];
        const hasPrevious = previous !== null;
        const filter = this.eventFilter(contactEvents);

        const reports = await this.batchRunReports(propertyId, [
            { dateRanges, metrics: [{ name: "sessions" }] },
            {
                dateRanges,
                dimensions: [{ name: "eventName" }],
                metrics: [{ name: "eventCount" }],
                dimensionFilter: filter
            },
            {
                dateRanges,
                metrics: [{ name: "totalUsers" }],
                dimensionFilter: filter
            },
            {
                dateRanges: current,
                dimensions: [{ name: range.gaDim }, { name: "eventName" }],
                metrics: [{ name: "eventCount" }],
                dimensionFilter: filter,
                limit: 10000
            },
            {
                dateRanges: current,
                dimensions: [{ name: "sessionDefaultChannelGroup" }],
                metrics: [{ name: "eventCount" }],
                dimensionFilter: filter,
                orderBys: [{ metric: { metricName: "eventCount" }, desc: true }]
            }
        ]);

        const byEvent = this.comparedByKey(reports[1], hasPrevious);
        const seriesByEvent = this.seriesByKey(reports[3], range, buckets);

        return {
            sessions: this.compared(reports[0], hasPrevious),
            people: this.compared(reports[2], hasPrevious),
            byEvent: Object.fromEntries(contactEvents.map(event => [
                event,
                byEvent.get(event) ?? { current: 0, previous: hasPrevious ? 0 : null }
            ])),
            seriesByEvent: Object.fromEntries(contactEvents.map(event => [
                event,
                seriesByEvent.get(event) ?? buckets.keys.map(() => 0)
            ])),
            bySource: this.labelValue(reports[4])
        };
    }

    // Embudo cerrado de personas: visitaron → vieron productos o servicios → te contactaron.
    // Sin secciones de interés, el paso del medio se omite
    static async getFunnel(propertyId: string, range: TDateRange, interestPrefixes: string[], contactEvents: string[]): Promise<TGAFunnelStep[]> {
        const or = (expressions: object[]) => expressions.length === 1 ? expressions[0] : { orGroup: { expressions } };

        const steps = [
            { name: "visited", filterExpression: { funnelEventFilter: { eventName: "session_start" } } },
            ...(interestPrefixes.length ? [{
                name: "interested",
                // Los pasos del embudo no aceptan pagePath; unifiedPagePathScreen es la misma ruta sin query.
                // Igual que sectionOf: "/" solo es la portada y "/productos" no incluye "/productos-nuevos"
                filterExpression: or(interestPrefixes.map(prefix => ({
                    funnelFieldFilter: { fieldName: "unifiedPagePathScreen", stringFilter: { matchType: "FULL_REGEXP", value: this.sectionRegex(prefix) } }
                })))
            }] : []),
            {
                name: "contacted",
                filterExpression: or(contactEvents.map(eventName => ({ funnelEventFilter: { eventName } })))
            }
        ];

        const data = await this.request<{ funnelTable?: TGAReport }>(propertyId, "runFunnelReport", {
            dateRanges: [{ startDate: range.start, endDate: range.end }],
            funnel: { isOpenFunnel: false, steps },
            funnelVisualizationType: "STANDARD_FUNNEL"
        }, TIMEOUT, API_ALPHA);

        // Cada fila es "1. visited", "2. interested"…; la primera métrica son las personas en ese paso
        const people = new Map(rowsOf(data.funnelTable).map(row => [dim(row).replace(/^\d+\.\s*/, ""), metric(row)]));

        return steps.map(step => ({ step: step.name, people: people.get(step.name) ?? 0 }));
    }

    static sectionRegex(prefix: string): string {
        const base = prefix.replace(/\/+$/, "");
        if (!base) return "^/$";
        return `^${base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(/.*)?$`;
    }

    // --- blog ---

    static async getBlog(propertyId: string, range: TPeriodRange, previous: TDateRange | null, buckets: TBuckets, prefix: string): Promise<TGABlog> {
        const dateRanges = this.dateRanges(range, previous);
        const current = [{ startDate: range.start, endDate: range.end }];
        const articles = prefix.endsWith("/") ? prefix : `${prefix}/`;

        const reports = await this.batchRunReports(propertyId, [
            {
                dateRanges,
                metrics: [{ name: "screenPageViews" }],
                dimensionFilter: this.beginsWith("pagePath", prefix)
            },
            {
                dateRanges: current,
                dimensions: [{ name: range.gaDim }],
                metrics: [{ name: "screenPageViews" }],
                dimensionFilter: this.beginsWith("pagePath", prefix),
                limit: 1000
            },
            {
                dateRanges: current,
                dimensions: [{ name: "pageTitle" }, { name: "pagePath" }],
                metrics: [{ name: "screenPageViews" }],
                dimensionFilter: this.beginsWith("pagePath", articles),
                orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
                limit: 10
            },
            {
                dateRanges: current,
                dimensions: [{ name: "sessionDefaultChannelGroup" }],
                metrics: [{ name: "sessions" }],
                dimensionFilter: this.beginsWith("landingPagePlusQueryString", prefix),
                orderBys: [{ metric: { metricName: "sessions" }, desc: true }]
            }
        ]);

        const views = new Map<string, number>();
        rowsOf(reports[1]).forEach(row => views.set(gaKey(dim(row), range.gran), metric(row)));

        return {
            views: this.compared(reports[0], previous !== null),
            series: alignToBuckets(views, buckets),
            topArticles: rowsOf(reports[2]).map(row => ({ title: dim(row, 0), path: dim(row, 1), views: metric(row) })),
            sources: this.labelValue(reports[3])
        };
    }

    // --- conteo de una conversión ---

    // Veces que se disparó un evento y personas distintas que lo dispararon
    static async getEventCount(propertyId: string, range: TDateRange, eventName: string) {
        const [report] = await this.batchRunReports(propertyId, [{
            dateRanges: [{ startDate: range.start, endDate: range.end }],
            metrics: [{ name: "eventCount" }, { name: "totalUsers" }],
            dimensionFilter: this.eventFilter([eventName])
        }]);

        const [row] = rowsOf(report);
        return { events: row ? metric(row, 0) : 0, people: row ? metric(row, 1) : 0 };
    }

    // --- realtime ---

    // Personas activas en los últimos 30 minutos
    static async getRealtimeUsers(propertyId: string): Promise<number> {
        const data = await this.request<TGAReport>(propertyId, "runRealtimeReport", { metrics: [{ name: "activeUsers" }] }, 10000);
        const [row] = rowsOf(data);
        return row ? metric(row) : 0;
    }
}
