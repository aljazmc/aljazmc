import { isMarkdown } from "@aljazmc/syntax";
import Printer from "../printer/markdown.js";
import type { Rules } from "../rules.js";
import { enabledIn, finish, type Language, sectionOf } from "./language.js";

/** Formats the code of a fenced block by its info string, undefined to keep it. */
export type Embed = (code: string, info: string) => string | undefined;

/** Markdown, with the code of fenced blocks formatted by `embed`. */
export default class Markdown implements Language {
    readonly #rules: Rules;
    readonly #embed: Embed;

    constructor(rules: Rules, embed: Embed) {
        this.#rules = rules;
        this.#embed = embed;
    }

    get enabled(): boolean {
        return enabledIn(this.#rules, "markdown");
    }

    matches(file: string): boolean {
        return isMarkdown(file);
    }

    format(source: string): string {
        const rules = sectionOf(this.#rules, "markdown");
        const printed = new Printer({
            lineWidth: rules.lineWidth,
            indent:
                rules.indentStyle === "tab"
                    ? "\t"
                    : " ".repeat(rules.indentWidth),
            proseWrap: rules.proseWrap,
            ...(rules.formatEmbeds && { embed: this.#embed }),
        }).format(source);
        return finish(printed, rules);
    }
}
