/**
 * Formats like the command line, with four spaces unless the rules say otherwise.
 */
import Config from "@aljazmc/config";
import defaults from "../../src/config.ts";
import Formatero from "../../src/formatero.ts";

export const format = (source: string, file = "a.ts", rules: object = {}) =>
    new Formatero(
        Config.merge(defaults.rules, {
            indentStyle: "space",
            indentWidth: 4,
            ...rules,
        }),
    ).format(source, file);
