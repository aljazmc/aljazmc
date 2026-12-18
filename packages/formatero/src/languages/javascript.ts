import { language, ParseError } from "@aljazmc/syntax";
import Printer, { type Options } from "../printer/javascript/index.js";
import ArrowParentheses from "../rules/arrow-parentheses.js";
import Indentation from "../rules/indentation.js";
import QuoteProperties from "../rules/quote-properties.js";
import Quotes from "../rules/quotes.js";
import Semicolons from "../rules/semicolons.js";
import Spacing from "../rules/spacing.js";
import TrailingCommas from "../rules/trailing-commas.js";
import type {
    Javascript,
    Json as JsonRules,
    Rule,
    Rules,
    Shared,
} from "../rules.js";
import Code from "../tokens/code.js";
import {
    enabledIn,
    FormatError,
    finish,
    type Language,
    located,
    lost,
    sectionOf,
} from "./language.js";

/** JSON has no JavaScript only rules, these keep the printer neutral. */
export const jsonDefaults = {
    arrowParentheses: "always",
    attributePosition: "auto",
    bracketSameLine: false,
    jsxQuoteStyle: "double",
    operatorLinebreak: "after",
    quoteProperties: "preserve",
    quoteStyle: "double",
    semicolons: "asNeeded",
} as const;

/** Plain JavaScript, as in scripts and JSON. */
export const plain = { typescript: false, jsx: false };

/** The options of the printer for rules of JavaScript or JSON. */
export function options(
    rules: Javascript | (JsonRules & typeof jsonDefaults),
    json: boolean,
    { typescript, jsx }: { typescript: boolean; jsx: boolean },
): Options {
    return {
        json,
        typescript,
        jsx,
        quote: rules.quoteStyle === "single" ? "'" : '"',
        jsxQuote: rules.jsxQuoteStyle === "single" ? "'" : '"',
        quoteProperties: rules.quoteProperties,
        semicolons: rules.semicolons === "always",
        trailingCommas: rules.trailingCommas,
        arrowParentheses: rules.arrowParentheses,
        bracketSpacing: rules.bracketSpacing,
        delimiterSpacing: rules.delimiterSpacing,
        bracketSameLine: rules.bracketSameLine,
        attributePosition: rules.attributePosition,
        expand: rules.expand,
        operatorLinebreak: rules.operatorLinebreak,
        indentWidth: rules.indentWidth,
        lineWidth: rules.lineWidth,
        useTabs: rules.indentStyle === "tab",
    };
}

/**
 * Prints with the full printer, or with formatWithErrors applies the token
 * rules when it cannot, like for a file with syntax errors.
 */
function print(
    source: string,
    rules: Shared,
    printing: Options,
    fallback: () => Rule[],
    code: () => Code,
): string {
    try {
        const { typescript, jsx } = printing;
        return finish(
            new Printer(printing).format(source, { typescript, jsx }),
            rules,
        );
    } catch (error) {
        if (!(error instanceof ParseError) && !lost(error)) throw error;
        if (rules.formatWithErrors) {
            const tokens = code();
            for (const rule of fallback()) rule.apply(tokens);
            return finish(tokens.toString(), rules);
        }
        if (!(error instanceof ParseError))
            throw new FormatError(error.message);
        throw located(error, source);
    }
}

/** JavaScript and TypeScript, with or without JSX. */
export class JavaScript implements Language {
    readonly #rules: Rules;

    constructor(rules: Rules) {
        this.#rules = rules;
    }

    get enabled(): boolean {
        return enabledIn(this.#rules, "javascript");
    }

    matches(file: string): boolean {
        return language(file)?.json === false;
    }

    format(source: string, file: string): string {
        const rules = sectionOf(this.#rules, "javascript");
        const { typescript, jsx } = language(file) ?? plain;
        return print(
            source,
            rules,
            options(rules, false, { typescript, jsx }),
            () => [
                new Quotes(rules),
                new QuoteProperties(rules),
                new Spacing(rules),
                new ArrowParentheses(rules),
                new TrailingCommas(rules),
                new Semicolons(rules),
                new Indentation(rules),
            ],
            () => new Code(source, { jsx }),
        );
    }
}

/** JSON and JSONC. */
export class Json implements Language {
    readonly #rules: Rules;

    constructor(rules: Rules) {
        this.#rules = rules;
    }

    get enabled(): boolean {
        return enabledIn(this.#rules, "json");
    }

    matches(file: string): boolean {
        return language(file)?.json === true;
    }

    format(source: string, file: string): string {
        const rules = sectionOf(this.#rules, "json");
        // strict JSON forbids trailing commas, only JSONC may have them
        if (file.endsWith(".json")) rules.trailingCommas = "none";
        // like npm, package.json is always expanded
        if (/(?:^|\/)package\.json$/.test(file) && rules.expand === "auto")
            rules.expand = "always";
        return print(
            source,
            rules,
            options({ ...rules, ...jsonDefaults }, true, plain),
            () => [
                new Spacing(rules),
                new TrailingCommas(rules),
                new Indentation(rules),
            ],
            () => new Code(source, { json: true }),
        );
    }
}
