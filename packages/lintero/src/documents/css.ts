import {
    type Css,
    type Language,
    type Parsed,
    parseCss,
} from "@aljazmc/syntax";
import type { Source } from "../analysis/context.js";
import type { Rule } from "../rules.js";
import {
    blocks,
    type Document,
    empty,
    type Handlers,
    handle,
    type Recovered,
} from "./document.js";

/** A CSS file or style, linted where it parses, with its errors reported too. */
export default class CssDocument implements Document {
    readonly language: Language;
    readonly parsed: Parsed;
    readonly trees: Partial<Source>;
    readonly errors: Recovered[];
    readonly script = false;
    readonly #sheet: Css.Stylesheet;

    constructor(text: string, language: Language) {
        this.language = language;
        this.#sheet = parseCss(text, { recover: true });
        this.parsed = empty(text, blocks(this.#sheet.comments));
        this.trees = {
            css: this.#sheet,
            cssParents: CssDocument.#parents(this.#sheet),
        };
        this.errors = this.#sheet.errors;
    }

    runs(rule: Rule): boolean {
        return rule.languages.includes("css");
    }

    traverse(handlers: Handlers): void {
        const visit = (items: Css.Item[]) => {
            for (const item of items)
                if (item.type === "Declaration")
                    handle(handlers, "CssDeclaration", item);
                else if (item.type === "Rule" || item.type === "AtRule") {
                    const key = item.type === "Rule" ? "CssRule" : "CssAtRule";
                    handle(handlers, key, item);
                    if (item.block) {
                        handle(handlers, "CssBlock", item.block);
                        visit(item.block.children);
                    }
                    handle(handlers, `${key}:exit`, item);
                }
        };
        handle(handlers, "CssStylesheet", this.#sheet);
        visit(this.#sheet.children);
        handle(handlers, "CssStylesheet:exit", this.#sheet);
    }

    /** The rule or at-rule around each item, the stylesheet for top level ones. */
    static #parents(
        sheet: Css.Stylesheet,
    ): Map<Css.Item | Css.Block, Css.Rule | Css.AtRule | Css.Stylesheet> {
        const parents = new Map<
            Css.Item | Css.Block,
            Css.Rule | Css.AtRule | Css.Stylesheet
        >();
        const link = (
            items: Css.Item[],
            parent: Css.Rule | Css.AtRule | Css.Stylesheet,
        ) => {
            for (const item of items) {
                parents.set(item, parent);
                if (
                    (item.type === "Rule" || item.type === "AtRule") &&
                    item.block
                ) {
                    parents.set(item.block, item);
                    link(item.block.children, item);
                }
            }
        };
        link(sheet.children, sheet);
        return parents;
    }
}
