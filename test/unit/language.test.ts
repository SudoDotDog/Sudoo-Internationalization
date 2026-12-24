/**
 * @author WMXPY
 * @namespace Internationalization
 * @description Language
 * @package Unit Test
 */

import { IETF_LOCALE } from "@sudoo/locale";
import { getLanguageLocale } from "../../src/language";

describe("Locale resolution", (): void => {

    it.each(Object.values(IETF_LOCALE))("matches the installed locale %s before falling back", (tag) => {
        expect(getLanguageLocale(tag.toUpperCase())).toBe(tag);
        expect(getLanguageLocale(tag.replace("-", "_"))).toBe(tag);
    });

    it("uses new regions and language defaults when the installed peer supplies them", () => {
        // CI still uses the 2.0.0 peer while 2.1.0 is awaiting publication.
        const additions = {
            CHINESE_HONG_KONG: "zh-HK",
            CHINESE_SINGAPORE: "zh-SG",
            ENGLISH_AUSTRALIA: "en-AU",
            ENGLISH_INDIA: "en-IN",
            GERMAN_GERMANY: "de-DE",
            ITALIAN_ITALY: "it-IT",
            PORTUGUESE_BRAZIL: "pt-BR",
            PORTUGUESE_PORTUGAL: "pt-PT",
            SPANISH_LATIN_AMERICA: "es-419",
        };
        jest.isolateModules(() => {
            jest.doMock("@sudoo/locale", () => ({
                IETF_LOCALE: { ...IETF_LOCALE, ...additions },
            }));
            const { getLanguageLocale: resolve } = jest.requireActual<typeof import("../../src/language")>("../../src/language");
            for (const tag of Object.values(additions)) {
                expect(resolve(tag.toUpperCase())).toBe(tag);
            }
            expect(resolve("zh-Hant-HK")).toBe("zh-HK");
            expect(resolve("zh-Hans-SG")).toBe("zh-SG");
            expect(resolve("en-IN-u-nu-latn")).toBe("en-IN");
            expect(resolve("de")).toBe("de-DE");
            expect(resolve("it")).toBe("it-IT");
            expect(resolve("pt")).toBe("pt-BR");
            expect(resolve("pt-PT")).toBe("pt-PT");
            expect(resolve("es")).toBe("es-ES");
        });
        jest.dontMock("@sudoo/locale");
    });

    it("returns only defaults provided by the installed peer", () => {
        for (const tag of ["de-DE", "it-IT", "pt-BR"]) {
            const expected = Object.values(IETF_LOCALE).find(locale => locale === tag);
            expect(getLanguageLocale(tag)).toBe(expected);
            expect(getLanguageLocale(tag.split("-")[0])).toBe(expected);
        }
    });

    it("uses the existing default for an unrecognized Spanish region", () => {
        expect(getLanguageLocale("es")).toBe(IETF_LOCALE.SPANISH_SPAIN);
        expect(getLanguageLocale("es-ZZ")).toBe(IETF_LOCALE.SPANISH_SPAIN);
        expect(getLanguageLocale("und")).toBeUndefined();
    });
});
