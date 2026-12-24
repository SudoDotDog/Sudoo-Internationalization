/**
 * @author WMXPY
 * @namespace Internationalization
 * @description Language
 */

import { IETF_LOCALE } from "@sudoo/locale";

const locales = new Map<string, IETF_LOCALE>();
for (const locale of Object.values(IETF_LOCALE)) {
    locales.set(locale.toLowerCase(), locale);
}

export const getLanguageLocale = (language: string): IETF_LOCALE | undefined => {

    const tag = language.toLowerCase().replace(/_/g, "-");
    const exact = locales.get(tag);
    if (exact !== undefined) {
        return exact;
    }

    // Keep the region in browser preferences such as zh-Hant-HK and en-IN-u-nu-latn.
    const [primary, second, third] = tag.split("-", 3);
    const region = second?.length === 4 ? third : second;
    if (region) {
        const regional = locales.get(`${primary}-${region}`);
        if (regional !== undefined) {
            return regional;
        }
    }

    switch (primary) {
        case "de":
            return locales.get("de-de");
        case "it":
            return locales.get("it-it");
        case "pt":
            return locales.get("pt-br");
        case "zh":
            return IETF_LOCALE.CHINESE_SIMPLIFIED;
        case "en":
            return IETF_LOCALE.ENGLISH_UNITED_STATES;
        case "fr":
            return IETF_LOCALE.FRENCH_FRANCE;
        case "ja":
            return IETF_LOCALE.JAPANESE_JAPAN;
        case "ko":
            return IETF_LOCALE.KOREAN_KOREA;
        case "mi":
            return IETF_LOCALE.MAORI_NEW_ZEALAND;
        case "ru":
            return IETF_LOCALE.RUSSIAN_RUSSIA;
        case "es":
            return IETF_LOCALE.SPANISH_SPAIN;
    }

    return undefined;
};

export const getSystemLanguage = (defaultLanguage: IETF_LOCALE = IETF_LOCALE.ENGLISH_UNITED_STATES): IETF_LOCALE => {

    if (!navigator) {
        return defaultLanguage;
    }

    if (Array.isArray(navigator.languages)) {

        for (const language of navigator.languages) {

            const locale: IETF_LOCALE | undefined = getLanguageLocale(language);

            if (locale) {
                return locale;
            }
        }
    }

    if (navigator.language) {

        const locale: IETF_LOCALE | undefined = getLanguageLocale(navigator.language);

        if (locale) {
            return locale;
        }
    }

    const legacyLanguageProperties: string[] = ["browserLanguage", "systemLanguage", "userLanguage"];
    for (const property of legacyLanguageProperties) {

        const language: any = navigator[property as any as keyof Navigator];
        if (typeof language !== "string") {
            continue;
        }

        const locale: IETF_LOCALE | undefined = getLanguageLocale(language);

        if (locale) {
            return locale;
        }
    }

    return defaultLanguage;
};
