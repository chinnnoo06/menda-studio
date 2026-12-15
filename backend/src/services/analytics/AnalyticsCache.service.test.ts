/// <reference types="jest" />
import { AnalyticsCache } from "./AnalyticsCache.service";

const flush = () => new Promise(resolve => setImmediate(resolve));

describe("AnalyticsCache", () => {
    beforeEach(() => AnalyticsCache.clear());

    it("varias peticiones esperan la misma consulta", async () => {
        const load = jest.fn(async () => ({ partial: false, value: 1 }));
        const [a, b] = await Promise.all([
            AnalyticsCache.get("k", 1000, load, 0),
            AnalyticsCache.get("k", 1000, load, 10)
        ]);
        expect(a).toBe(b);
        expect(load).toHaveBeenCalledTimes(1);
    });

    it("vuelve a consultar cuando vence", async () => {
        const load = jest.fn(async () => ({ partial: false }));
        await AnalyticsCache.get("k", 1000, load, 0);
        await AnalyticsCache.get("k", 1000, load, 1001);
        expect(load).toHaveBeenCalledTimes(2);
    });

    it("olvida una consulta fallida", async () => {
        const load = jest.fn()
            .mockRejectedValueOnce(new Error("cuota"))
            .mockResolvedValueOnce({ partial: false });
        await expect(AnalyticsCache.get("k", 1000, load, 0)).rejects.toThrow("cuota");
        await flush();
        await expect(AnalyticsCache.get("k", 1000, load, 1)).resolves.toEqual({ partial: false });
        expect(load).toHaveBeenCalledTimes(2);
    });

    it("no guarda una respuesta parcial", async () => {
        const load = jest.fn(async () => ({ partial: true }));
        await AnalyticsCache.get("k", 1000, load, 0);
        await flush();
        await AnalyticsCache.get("k", 1000, load, 1);
        expect(load).toHaveBeenCalledTimes(2);
    });

    it("clearCompany olvida solo las pantallas de esa empresa", async () => {
        const load = jest.fn(async () => ({ partial: false }));
        await AnalyticsCache.get("1:summary:30days", 1000, load, 0);
        await AnalyticsCache.get("12:summary:30days", 1000, load, 0);
        AnalyticsCache.clearCompany(1);
        await AnalyticsCache.get("1:summary:30days", 1000, load, 1);
        await AnalyticsCache.get("12:summary:30days", 1000, load, 1);
        expect(load).toHaveBeenCalledTimes(3);
    });
});
