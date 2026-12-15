import { ANALYTICS_TIMEZONE } from "../config/env";
import { AnalyticsPeriod } from "../types/enums/analytics.enums";
import { TBuckets, TDateRange, TGranularity, TPeriodRange } from "../types/analytics/analytics.types";

export const DEFAULT_PERIOD = AnalyticsPeriod.LAST_30_DAYS;

// GA4 no tiene datos antes de 2020 para ningún cliente de Menda
const ALL_START = "2020-01-01";

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

const pad = (n: number) => String(n).padStart(2, "0");

// Los días de calendario se manejan como Date a medianoche UTC, sin horas
export const isoDay = (date: Date) => `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;

const parseDay = (day: string) => new Date(`${day}T00:00:00Z`);

export const todayInTimezone = (now = new Date(), timeZone = ANALYTICS_TIMEZONE) => {
    const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(now).split("-").map(Number);

    return new Date(Date.UTC(y, m - 1, d));
};

export const addDays = (date: Date, days: number) => {
    const copy = new Date(date);
    copy.setUTCDate(copy.getUTCDate() + days);
    return copy;
};

const monthStart = (date: Date, months = 0) => new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1));

// Mueve `months` meses conservando el día; si no existe (31 → febrero), usa el último del mes
const addMonths = (date: Date, months: number) => {
    const target = monthStart(date, months);
    const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
    target.setUTCDate(Math.min(date.getUTCDate(), lastDay));
    return target;
};

export const periodRange = (period: AnalyticsPeriod, today = todayInTimezone()): TPeriodRange => {
    const end = isoDay(today);

    switch (period) {
        case AnalyticsPeriod.TODAY:
            return { start: end, end, gaDim: "hour", gran: "hour" };
        case AnalyticsPeriod.MONTH:
            return { start: isoDay(monthStart(today)), end, gaDim: "date", gran: "day" };
        case AnalyticsPeriod.LAST_7_DAYS:
            return { start: isoDay(addDays(today, -6)), end, gaDim: "date", gran: "day" };
        case AnalyticsPeriod.LAST_6_MONTHS:
            return { start: isoDay(monthStart(today, -5)), end, gaDim: "yearMonth", gran: "month" };
        case AnalyticsPeriod.LAST_12_MONTHS:
            return { start: isoDay(monthStart(today, -11)), end, gaDim: "yearMonth", gran: "month" };
        case AnalyticsPeriod.ALL:
            return { start: ALL_START, end, gaDim: "yearMonth", gran: "month" };
        case AnalyticsPeriod.LAST_30_DAYS:
        default:
            return { start: isoDay(addDays(today, -29)), end, gaDim: "date", gran: "day" };
    }
};

// Periodo anterior equivalente, para "▲ 12% contra los 30 días anteriores".
// `today` y `all` no se comparan
export const previousRange = (period: AnalyticsPeriod, range: TDateRange): TDateRange | null => {
    const start = parseDay(range.start);
    const end = parseDay(range.end);

    switch (period) {
        case AnalyticsPeriod.LAST_7_DAYS:
            return { start: isoDay(addDays(start, -7)), end: isoDay(addDays(end, -7)) };
        case AnalyticsPeriod.LAST_30_DAYS:
            return { start: isoDay(addDays(start, -30)), end: isoDay(addDays(end, -30)) };
        case AnalyticsPeriod.MONTH:
            return { start: isoDay(addMonths(start, -1)), end: isoDay(addMonths(end, -1)) };
        case AnalyticsPeriod.LAST_6_MONTHS:
            return { start: isoDay(addMonths(start, -6)), end: isoDay(addMonths(end, -6)) };
        case AnalyticsPeriod.LAST_12_MONTHS:
            return { start: isoDay(addMonths(start, -12)), end: isoDay(addMonths(end, -12)) };
        case AnalyticsPeriod.TODAY:
        case AnalyticsPeriod.ALL:
        default:
            return null;
    }
};

// Lista ordenada de buckets: llaves canónicas y etiquetas cortas
export const buildBuckets = (start: string, end: string, gran: TGranularity): TBuckets => {
    const keys: string[] = [];
    const labels: string[] = [];

    if (gran === "hour") {
        for (let h = 0; h < 24; h++) {
            keys.push(pad(h));
            labels.push(`${pad(h)}:00`);
        }
    } else if (gran === "day") {
        const last = parseDay(end);

        for (let cur = parseDay(start); cur <= last; cur = addDays(cur, 1)) {
            keys.push(isoDay(cur));
            labels.push(`${pad(cur.getUTCDate())}/${pad(cur.getUTCMonth() + 1)}`);
        }
    } else {
        const last = monthStart(parseDay(end));

        for (let cur = monthStart(parseDay(start)); cur <= last; cur = monthStart(cur, 1)) {
            keys.push(isoDay(cur).slice(0, 7));
            labels.push(`${MONTHS[cur.getUTCMonth()]} ${String(cur.getUTCFullYear()).slice(2)}`);
        }
    }

    return { keys, labels };
};

// Valor de la dimensión de GA4 a llave de bucket: "8" → "08", 20240115 → 2024-01-15, 202401 → 2024-01
export const gaKey = (value: string, gran: TGranularity) => {
    if (gran === "hour") return value.padStart(2, "0");
    if (gran === "day") return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
    return `${value.slice(0, 4)}-${value.slice(4, 6)}`;
};

// Alinea un mapa llave → valor con los buckets del periodo (los huecos valen 0)
export const alignToBuckets = (map: Map<string, number>, buckets: TBuckets) =>
    buckets.keys.map(key => map.get(key) ?? 0);
