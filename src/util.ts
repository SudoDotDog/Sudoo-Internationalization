/**
 * @author WMXPY
 * @namespace Internationalization
 * @description Util
 */

import { BasicReplacement, PROFILE, RecordReplacement, Replacement } from "./declare";

export const fillBasicReplacementMessage = (message: string, placeholder: string, replacement: BasicReplacement): string => {

    const value = String(replacement);
    if (/^\{[^{}]+\}$/u.test(placeholder)) {
        return message.replaceAll(placeholder, () => value);
    }
    return message.replace(placeholder, () => value);
};

export const fillRecordReplacementMessage = (message: string, replacement: RecordReplacement): string => {

    return fillMessage(message, replacement);
};

export const fillMessage = (message: string, ...replacements: Replacement[]): string => {

    if (replacements.length === 0) {
        return message;
    }

    const positional: BasicReplacement[] = [];
    const named = new Map<string, BasicReplacement>();
    for (const replacement of replacements) {
        if (replacement instanceof Date || replacement === null || typeof replacement !== "object") {
            positional.push(replacement);
        } else {
            for (const key of Object.keys(replacement)) {
                named.set(key, replacement[key]);
            }
        }
    }

    // Match only the original template. Values can contain both dollar signs and braces.
    let index = 0;
    return message.replace(/\{([^{}]*)\}/gu, (token: string, key: string) => {
        if (key === "") {
            return index < positional.length ? String(positional[index++]) : token;
        }
        return named.has(key) ? String(named.get(key)) : token;
    });
};

export const profileOrEmpty = (profile?: PROFILE): PROFILE => {

    if (profile) {
        return profile;
    }
    return {};
};
