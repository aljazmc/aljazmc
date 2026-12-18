import TextIndentation from "../rules/text-indentation.js";
import type { Rules } from "../rules.js";
import { type Language, shared, withEndings } from "./language.js";

/** Any other file, as text: only its indentation and line endings change. */
export default class Text implements Language {
    readonly #rules: Rules;

    constructor(rules: Rules) {
        this.#rules = rules;
    }

    get enabled(): boolean {
        return this.#rules.enabled;
    }

    matches(): boolean {
        return true;
    }

    format(source: string): string {
        const rules = shared(this.#rules);
        return withEndings(new TextIndentation(rules).format(source), rules);
    }
}
