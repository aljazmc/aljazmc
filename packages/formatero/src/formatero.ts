import { Includes } from "@aljazmc/config";
import { isMarkdown, ParseError, parse } from "@aljazmc/syntax";
import Css from "./languages/css.js";
import Html from "./languages/html.js";
import { JavaScript, Json } from "./languages/javascript.js";
import { FormatError, type Language } from "./languages/language.js";
import Markdown from "./languages/markdown.js";
import Text from "./languages/text.js";
import Yaml from "./languages/yaml.js";
import type { Rules } from "./rules.js";

export { FormatError };

/** Formats files by the rules, each in its language, other files as text. */
export default class Formatero {
    readonly #rules: Rules;
    readonly #includes: Includes;
    readonly #languages: Language[];
    readonly #text: Language;

    constructor(rules: Rules) {
        this.#rules = rules;
        this.#includes = new Includes(rules.includes);
        this.#languages = [
            new Yaml(rules),
            new Css(rules),
            new Markdown(rules, (code, info) => this.#embed(code, info)),
            new Html(rules),
            new JavaScript(rules),
            new Json(rules),
        ];
        this.#text = new Text(rules);
    }

    /** Whether the rules format a file at all, its language may be disabled. */
    formats(file: string): boolean {
        return (
            this.#language(file).enabled &&
            (file === "" || this.#includes.matches(file))
        );
    }

    /** Formats source, unchanged when the file is not formatted. */
    format(source: string, file = ""): string {
        if (!this.formats(file)) return source;
        return this.#language(file).format(source, file);
    }

    /** The language of a file, by its extension. */
    #language(file: string): Language {
        return (
            this.#languages.find((language) => language.matches(file)) ??
            this.#text
        );
    }

    /**
     * Formats the code of a fenced block like a file of its language, it
     * stays as written when it has errors or is in another language.
     */
    #embed(code: string, info: string): string | undefined {
        const file = Formatero.#embedded(info);
        if (!file || !this.#language(file).enabled) return;
        // a hashbang starts a file, not a block
        if (code.startsWith("#!") && !isMarkdown(file)) return;
        // `js` is JavaScript without JSX
        if (/^embed\.c?js$/.test(file))
            try {
                parse(code, { typescript: false, jsx: false });
            } catch (error) {
                if (error instanceof ParseError) return;
                throw error;
            }
        try {
            // the language's own line endings and final newline do not apply in Markdown
            return new Formatero({ ...this.#rules, formatWithErrors: false })
                .#language(file)
                .format(code, file)
                .replace(/\r\n?/g, "\n")
                .replace(/\n+$/, "");
        } catch (error) {
            if (error instanceof FormatError) return;
            throw error;
        }
    }

    /** A file name for the language of an info string. */
    static #embedded(info: string): string | undefined {
        const language = info.split(/\s/)[0]?.toLowerCase() ?? "";
        if (/^m?js$/.test(language)) return "embed.js";
        if (/^(?:jsx|javascript|javascriptreact)$/.test(language))
            return "embed.jsx";
        if (language === "cjs") return "embed.cjs";
        if (/^(?:ts|typescript|d\.ts)$/.test(language)) return "embed.ts";
        if (/^(?:mts|cts|d\.mts|d\.cts)$/.test(language)) return "embed.mts";
        if (/^(?:tsx|typescriptreact)$/.test(language)) return "embed.tsx";
        if (/^(?:json|jsonld|webapp|webmanifest)$/.test(language))
            return "embed.json";
        if (
            /^(?:jsonc|snippets|code-snippets|code-workspace|sublime[-_]\w+)$/.test(
                language,
            )
        )
            return "embed.jsonc";
        if (/^(?:md|markdown)$/.test(language)) return "embed.md";
        if (/^html?$/.test(language)) return "embed.html";
        if (/^ya?ml$/.test(language)) return "embed.yml";
        if (language === "css") return "embed.css";
    }
}
