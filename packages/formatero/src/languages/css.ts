import { isCss, ParseError } from "@aljazmc/syntax";
import Printer from "../printer/css.js";
import type { Css as CssRules, Rules, Shared } from "../rules.js";
import {
    enabledIn,
    FormatError,
    finish,
    type Language,
    located,
    lost,
    sectionOf,
} from "./language.js";

/** The CSS printer for rules, also of the styles in HTML. */
export function printer(rules: Shared & Omit<CssRules, keyof Shared>): Printer {
    return new Printer({
        lineWidth: rules.lineWidth,
        indentWidth: rules.indentWidth,
        useTabs: rules.indentStyle === "tab",
        quote: rules.quoteStyle === "single" ? "'" : '"',
        delimiterSpacing: rules.delimiterSpacing,
    });
}

/** CSS. */
export default class Css implements Language {
    readonly #rules: Rules;

    constructor(rules: Rules) {
        this.#rules = rules;
    }

    get enabled(): boolean {
        return enabledIn(this.#rules, "css");
    }

    matches(file: string): boolean {
        return isCss(file);
    }

    format(source: string): string {
        const rules = sectionOf(this.#rules, "css");
        let printed: string;
        try {
            printed = printer(rules).format(source);
        } catch (error) {
            if (lost(error)) throw new FormatError(error.message);
            if (!(error instanceof ParseError)) throw error;
            throw located(error, source);
        }
        return finish(printed, rules);
    }
}
