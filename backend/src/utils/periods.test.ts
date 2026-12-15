/// <reference types="jest" />
import { AnalyticsPeriod } from "../types/enums/analytics.enums";
import { buildBuckets, gaKey, periodRange, previousRange, todayInTimezone } from "./periods";

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);

describe("todayInTimezone", () => {
    it("usa el día de Guadalajara aunque en UTC ya sea mañana", () => {
        // 2026-12-15 03:00 UTC = 2026-12-14 21:00 en America/Mexico_City
        const today = todayInTimezone(new Date("2026-12-15T03:00:00Z"), "America/Mexico_City");
        expect(today.toISOString().slice(0, 10)).toBe("2026-12-14");
    });
});

describe("periodRange", () => {
    const today = day("2026-12-14");

    it.each([
        [AnalyticsPeriod.TODAY, "2026-12-14", "hour"],
        [AnalyticsPeriod.MONTH, "2026-12-01", "day"],
        [AnalyticsPeriod.LAST_7_DAYS, "2026-12-08", "day"],
        [AnalyticsPeriod.LAST_30_DAYS, "2026-11-15", "day"],
        [AnalyticsPeriod.LAST_6_MONTHS, "2026-07-01", "month"],
        [AnalyticsPeriod.LAST_12_MONTHS, "2026-01-01", "month"],
        [AnalyticsPeriod.ALL, "2020-01-01", "month"]
    ])("%s empieza en %s", (period, start, gran) => {
        const range = periodRange(period, today);
        expect(range.start).toBe(start);
        expect(range.end).toBe("2026-12-14");
        expect(range.gran).toBe(gran);
    });
});

describe("previousRange", () => {
    const prev = (period: AnalyticsPeriod, today: string) => previousRange(period, periodRange(period, day(today)));

    it("today y all no se comparan", () => {
        expect(prev(AnalyticsPeriod.TODAY, "2026-12-14")).toBeNull();
        expect(prev(AnalyticsPeriod.ALL, "2026-12-14")).toBeNull();
    });

    it("7 y 30 días: el bloque inmediato anterior del mismo largo", () => {
        expect(prev(AnalyticsPeriod.LAST_7_DAYS, "2026-12-14")).toEqual({ start: "2026-12-01", end: "2026-12-07" });
        expect(prev(AnalyticsPeriod.LAST_30_DAYS, "2026-12-14")).toEqual({ start: "2026-10-16", end: "2026-11-14" });
    });

    it("este mes: los mismos días del mes anterior", () => {
        expect(prev(AnalyticsPeriod.MONTH, "2026-12-14")).toEqual({ start: "2026-11-01", end: "2026-11-14" });
    });

    it("este mes: si el día no existe en el mes anterior usa el último", () => {
        expect(prev(AnalyticsPeriod.MONTH, "2026-03-31")).toEqual({ start: "2026-02-01", end: "2026-02-28" });
    });

    it("6 y 12 meses: el mismo tramo, meses antes (cruza el año)", () => {
        expect(prev(AnalyticsPeriod.LAST_6_MONTHS, "2026-12-14")).toEqual({ start: "2026-01-01", end: "2026-06-14" });
        expect(prev(AnalyticsPeriod.LAST_12_MONTHS, "2026-12-14")).toEqual({ start: "2025-01-01", end: "2025-12-14" });
    });

    it("7 días cruza el año", () => {
        expect(prev(AnalyticsPeriod.LAST_7_DAYS, "2027-01-03")).toEqual({ start: "2026-12-21", end: "2026-12-27" });
    });
});

describe("buildBuckets", () => {
    it("por hora: 24 buckets", () => {
        expect(buildBuckets("2026-12-14", "2026-12-14", "hour").keys).toHaveLength(24);
    });

    it("por día: incluye inicio y fin, cruzando el año", () => {
        const { keys, labels } = buildBuckets("2026-12-30", "2027-01-02", "day");
        expect(keys).toEqual(["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]);
        expect(labels[2]).toBe("01/01");
    });

    it("por mes", () => {
        const { keys, labels } = buildBuckets("2026-11-15", "2027-01-02", "month");
        expect(keys).toEqual(["2026-11", "2026-12", "2027-01"]);
        expect(labels[2]).toBe("Ene 27");
    });
});

describe("gaKey", () => {
    it("convierte las dimensiones de GA4 a llaves de bucket", () => {
        expect(gaKey("8", "hour")).toBe("08");
        expect(gaKey("20261214", "day")).toBe("2026-12-14");
        expect(gaKey("202612", "month")).toBe("2026-12");
    });
});
