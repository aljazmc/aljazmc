import { isYaml, ParseError } from "@aljazmc/syntax";
import Printer from "../printer/yaml.js";
import type { Rules } from "../rules.js";
import {
    enabledIn,
    finish,
    type Language,
    located,
    sectionOf,
} from "./language.js";

/**
 * YAML. Its indentation is spaces, as YAML has no tabs, and its flow
 * mappings have spaces inside unless `bracketSpacing` turns them off, its
 * flow sequences only when it is set for YAML.
 */
export default class Yaml implements Language {
    readonly #rules: Rules;

    constructor(rules: Rules) {
        this.#rules = rules;
    }

    get enabled(): boolean {
        return enabledIn(this.#rules, "yaml");
    }

    matches(file: string): boolean {
        return isYaml(file);
    }

    format(source: string): string {
        const rules = sectionOf(this.#rules, "yaml");
        const bom = source.startsWith("\uFEFF") ? "\uFEFF" : "";
        const text = source.slice(bom.length).replace(/\r\n?/g, "\n");
        const spacing = this.#rules.yaml.bracketSpacing;
        let printed: string;
        try {
            printed = new Printer({
                lineWidth: rules.lineWidth,
                indentWidth: rules.indentWidth,
                quote: rules.quoteStyle === "single" ? "'" : '"',
                bracketSpacing: {
                    mapping: spacing ?? rules.bracketSpacing,
                    sequence: spacing ?? false,
                },
            }).format(text);
        } catch (error) {
            if (!(error instanceof ParseError)) throw error;
            if (rules.formatWithErrors) return source;
            throw located(error, text);
        }
        return finish(bom + printed, rules);
    }
}
