/// <reference types="jest" />
import { GoogleAnalyticsRepository } from "./GoogleAnalytics.repository";

describe("GoogleAnalyticsRepository.sectionRegex", () => {
    const matches = (prefix: string, path: string) => new RegExp(GoogleAnalyticsRepository.sectionRegex(prefix)).test(path);

    it("una sección agrupa su ruta y sus subrutas, no las que solo empiezan igual", () => {
        expect(matches("/productos", "/productos")).toBe(true);
        expect(matches("/productos", "/productos/luminarias")).toBe(true);
        expect(matches("/productos/", "/productos/luminarias")).toBe(true);
        expect(matches("/productos", "/productos-nuevos")).toBe(false);
    });

    it("\"/\" solo es la portada", () => {
        expect(matches("/", "/")).toBe(true);
        expect(matches("/", "/contacto")).toBe(false);
    });

    it("escapa los caracteres especiales", () => {
        expect(matches("/a.b", "/a.b")).toBe(true);
        expect(matches("/a.b", "/axb")).toBe(false);
    });
});
