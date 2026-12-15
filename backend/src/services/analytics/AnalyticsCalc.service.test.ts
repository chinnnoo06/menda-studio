/// <reference types="jest" />
import { AnalyticsCalc } from "./AnalyticsCalc.service";

describe("AnalyticsCalc.rate", () => {
    it("redondea a dos decimales", () => {
        expect(AnalyticsCalc.rate(1, 3)).toBe(33.33);
    });

    it("null sin datos o sin base", () => {
        expect(AnalyticsCalc.rate(null, 10)).toBeNull();
        expect(AnalyticsCalc.rate(5, null)).toBeNull();
        expect(AnalyticsCalc.rate(5, 0)).toBeNull();
    });

    it("compara actual y anterior", () => {
        expect(AnalyticsCalc.comparedRate({ current: 4, previous: null }, { current: 200, previous: 150 }))
            .toEqual({ current: 2, previous: null });
    });
});

const row = (key: string, impressions: number, clicks: number, position = 5) => ({ keys: [key], impressions, clicks, position });

describe("AnalyticsCalc.searchTotals", () => {
    it("CTR en porcentaje y posición ponderada por impresiones", () => {
        const totals = AnalyticsCalc.searchTotals([row("a", 100, 10, 2), row("b", 300, 3, 10)]);
        expect(totals).toEqual({ impressions: 400, clicks: 13, ctr: 3.25, position: 8 });
    });

    it("sin datos: CTR y posición null", () => {
        expect(AnalyticsCalc.searchTotals([])).toEqual({ impressions: 0, clicks: 0, ctr: null, position: null });
    });
});

describe("AnalyticsCalc.searchSeries", () => {
    it("agrupa días en meses y rellena con ceros", () => {
        const series = AnalyticsCalc.searchSeries(
            [row("2026-11-03", 10, 1), row("2026-11-20", 30, 2), row("2027-01-02", 5, 0)],
            { keys: ["2026-11", "2026-12", "2027-01"], labels: ["Nov 26", "Dic 26", "Ene 27"] }
        );
        expect(series.impressions).toEqual([40, 0, 5]);
        expect(series.clicks).toEqual([3, 0, 0]);
        expect(series.ctr[1]).toBeNull();
    });
});

describe("AnalyticsCalc.queryMovers", () => {
    it("ignora búsquedas con menos de 20 impresiones en los dos periodos", () => {
        const { rising, falling } = AnalyticsCalc.queryMovers(
            [row("lamparas led", 19, 5), row("luminarias", 25, 8), row("reflector", 30, 1)],
            [row("lamparas led", 10, 0), row("luminarias", 40, 2), row("reflector", 15, 6)]
        );
        expect(rising.map(m => m.query)).toEqual(["luminarias"]);
        expect(falling.map(m => m.query)).toEqual(["reflector"]);
    });

    it("cuenta una búsqueda que solo aparece en un periodo si pasa el umbral ahí", () => {
        const { rising, falling } = AnalyticsCalc.queryMovers([row("nueva", 50, 4)], [row("perdida", 60, 3)]);
        expect(rising[0]).toEqual({ query: "nueva", current: { impressions: 50, clicks: 4 }, previous: { impressions: 0, clicks: 0 } });
        expect(falling[0].query).toBe("perdida");
    });

    it("ordena por cambio de clics y desempata por impresiones", () => {
        const { rising } = AnalyticsCalc.queryMovers(
            [row("a", 100, 5), row("b", 200, 5), row("c", 100, 9)],
            [row("a", 100, 0), row("b", 100, 0), row("c", 100, 0)]
        );
        expect(rising.map(m => m.query)).toEqual(["c", "b", "a"]);
    });
});

describe("AnalyticsCalc.sectionOf", () => {
    const sections = [
        { name: "Inicio", pathPrefix: "/" },
        { name: "Productos", pathPrefix: "/productos" },
        { name: "Iluminación exterior", pathPrefix: "/productos/exterior/" }
    ];

    it("/ solo agrupa la portada", () => {
        expect(AnalyticsCalc.sectionOf("/", sections)).toBe("Inicio");
        expect(AnalyticsCalc.sectionOf("/?utm_source=fb", sections)).toBe("Inicio");
        expect(AnalyticsCalc.sectionOf("/nosotros", sections)).toBeNull();
    });

    it("gana el prefijo más largo y respeta los segmentos", () => {
        expect(AnalyticsCalc.sectionOf("/productos/lamparas", sections)).toBe("Productos");
        expect(AnalyticsCalc.sectionOf("/productos/exterior/reflector", sections)).toBe("Iluminación exterior");
        expect(AnalyticsCalc.sectionOf("/productos-nuevos", sections)).toBeNull();
    });

    it("suma vistas por sección", () => {
        expect(AnalyticsCalc.viewsBySection(
            [{ path: "/", views: 5 }, { path: "/productos/a", views: 3 }, { path: "/productos/b", views: 4 }, { path: "/x", views: 1 }],
            sections
        )).toEqual([{ section: "Productos", views: 7 }, { section: "Inicio", views: 5 }, { section: null, views: 1 }]);
    });
});

describe("AnalyticsCalc.funnelRates", () => {
    it("porcentaje de un paso al siguiente", () => {
        expect(AnalyticsCalc.funnelRates([
            { step: "visited", people: 200 }, { step: "interested", people: 50 }, { step: "contacted", people: 5 }
        ]).map(step => step.rate)).toEqual([null, 25, 10]);
    });
});
