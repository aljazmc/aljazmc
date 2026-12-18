import { isHtml, ParseError } from "@aljazmc/syntax";
import Printer from "../printer/html/index.js";
import JavaScriptPrinter from "../printer/javascript/index.js";
import type { Html as HtmlRules, Rules, Shared } from "../rules.js";
import { printer as cssPrinter } from "./css.js";
import { jsonDefaults, options, plain } from "./javascript.js";
import {
    enabledIn,
    FormatError,
    finish,
    type Language,
    located,
    lost,
    sectionOf,
    shared,
} from "./language.js";

/** HTML, with its scripts and styles formatted in their languages. */
export default class Html implements Language {
    readonly #rules: Rules;

    constructor(rules: Rules) {
        this.#rules = rules;
    }

    get enabled(): boolean {
        return enabledIn(this.#rules, "html");
    }

    matches(file: string): boolean {
        return isHtml(file);
    }

    format(source: string): string {
        const rules = sectionOf(this.#rules, "html");
        let printed: string;
        try {
            printed = new Printer({
                lineWidth: rules.lineWidth,
                indentWidth: rules.indentWidth,
                useTabs: rules.indentStyle === "tab",
                attributePosition: rules.attributePosition,
                bracketSameLine: rules.bracketSameLine,
                indentScriptAndStyle: rules.indentScriptAndStyle,
                selfCloseVoidElements: rules.selfCloseVoidElements,
                whitespaceSensitivity: rules.whitespaceSensitivity,
                trailingNewline: rules.trailingNewline,
                embed: (code, language, level) =>
                    this.#script(code, language, level, rules),
            }).format(source);
        } catch (error) {
            if (!(error instanceof ParseError)) throw error;
            throw located(error, source);
        }
        return finish(printed, rules);
    }

    /**
     * Formats the code of a script or style at an indentation level, with the
     * layout of HTML and the other rules of its language.
     */
    #script(
        code: string,
        language: "javascript" | "module" | "json" | "css",
        level: number,
        html: Shared & HtmlRules,
    ): string {
        const layout = {
            indentStyle: html.indentStyle,
            indentWidth: html.indentWidth,
            lineWidth: html.lineWidth,
        };
        const { javascript, json, css } = this.#rules;
        const rest = shared(this.#rules);
        // a comment the printers would lose fails the file, not the run
        try {
            if (language === "css")
                return cssPrinter({ ...rest, ...css, ...layout })
                    .format(code, level)
                    .replace(/\n+$/, "");
            const printing =
                language === "json"
                    ? options(
                          { ...rest, ...json, ...layout, ...jsonDefaults },
                          true,
                          plain,
                      )
                    : options(
                          { ...rest, ...javascript, ...layout },
                          false,
                          plain,
                      );
            return new JavaScriptPrinter(printing)
                .format(code, plain, level)
                .replace(/\n+$/, "");
        } catch (error) {
            if (lost(error)) throw new FormatError(error.message);
            throw error;
        }
    }
}
