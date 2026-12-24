/**
 * @author WMXPY
 * @namespace Internationalization
 * @description Util
 * @package Unit Test
 */

import Chance from "chance";
import { RecordReplacement } from "../../src/declare";
import { fillBasicReplacementMessage, fillMessage, fillRecordReplacementMessage } from "../../src/util";

describe('Given [Utils] helper functions', (): void => {

    const chance: Chance.Chance = new Chance('internationalization-util');

    it('should be able to fill simple message', (): void => {

        const message: string = chance.string();

        expect(fillMessage(message)).toEqual(message);
    });

    it('should be able to fill complex message', (): void => {

        const slots: string[] = [
            chance.string(),
            chance.string(),
            chance.string(),
        ];
        const slot1: string = chance.string();
        const slot2: string = chance.string();
        const message: string = slots.join('{}');

        expect(fillMessage(message, slot1, slot2)).toEqual(
            `${slots[0]}${slot1}${slots[1]}${slot2}${slots[2]}`,
        );
    });

    it('should be able to fill not string message', (): void => {

        const message: string = chance.string();
        const slot: Date = chance.date();

        expect(fillMessage(message + '{}', slot)).toEqual(
            `${message}${slot.toString()}`,
        );
    });

    it('should be able to fill object message', (): void => {

        const value: string = chance.string();
        const message: string = chance.string();
        const slot: RecordReplacement = {
            foo: value,
        };

        expect(fillMessage(message + '{foo}', slot)).toEqual(
            `${message}${value}`,
        );
    });

    it('should be able to fill combined message', (): void => {

        const value: string = chance.string();
        const innerValue: string = chance.string();
        const message: string = chance.string();
        const slot: RecordReplacement = {
            foo: value,
        };

        expect(fillMessage(message + '{}{foo}', slot, innerValue)).toEqual(
            `${message}${innerValue}${value}`,
        );
    });

    it("treats replacement syntax as literal text in every helper", (): void => {

        const value = "$& $$ $' $` $1";
        expect(fillBasicReplacementMessage("a{}b{}", "{}", value)).toBe("a" + value + "b{}");
        expect(fillBasicReplacementMessage("{name}/{name}", "{name}", value)).toBe(value + "/" + value);
        expect(fillRecordReplacementMessage("a{name}b{name}", { name: value })).toBe("a" + value + "b" + value);
        expect(fillMessage("a{}b{name}", value, { name: value })).toBe("a" + value + "b" + value);
    });

    it("does not interpret placeholders inside replacement values", (): void => {

        expect(fillMessage("{identity} in {app}", { identity: "Alex {app}", app: "Studio" }))
            .toBe("Alex {app} in Studio");
        expect(fillMessage("{} / {} / {name}", "{name} {}", "two", { name: "{}" }))
            .toBe("{name} {} / two / {}");
    });

    it("combines records and positional arguments without losing earlier substitutions", (): void => {

        expect(fillMessage("{} {b} {a} {} {a}", 0, { a: "old" }, false, { b: "B", a: "A" }))
            .toBe("0 B A false A");
    });

    it("keeps missing placeholders and uses only supplied keys", (): void => {

        expect(fillMessage("{} {} {missing} {toString} {constructor}", 1, { missingValue: "ignored" }))
            .toBe("1 {} {missing} {toString} {constructor}");
        expect(fillMessage("{user.name} {user-name} {空}", { "user.name": "A", "user-name": "B", "空": "" }))
            .toBe("A B ");
    });
});
