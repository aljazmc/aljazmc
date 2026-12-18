import { EOL } from "node:os";
import { Lines, type ParseError } from "@aljazmc/syntax";
import type { Rules, Shared } from "../rules.js";

/** A file that cannot be formatted, like one with syntax errors. */
export class FormatError extends Error {}

/** A language formatero formats, chosen by the extension of a file. */
export interface Language {
    /** Whether a file is in this language. */
    matches(file: string): boolean;
    /** Whether the rules format the language, its section may turn it off. */
    readonly enabled: boolean;
    /** Formats a source of a file in this language. */
    format(source: string, file: string): string;
}

/** The language sections and file settings of the rules, which are not shared. */
type Own = "javascript" | "json" | "markdown" | "html" | "css" | "yaml";

/** The rules every language shares, without the language sections. */
export function shared(rules: Rules): Shared {
    const {
        javascript: _javascript,
        json: _json,
        markdown: _markdown,
        html: _html,
        css: _css,
        yaml: _yaml,
        includes: _includes,
        useEditorconfig: _useEditorconfig,
        ...rest
    } = rules;
    return rest;
}

/** The shared rules, with those of a language section over them. */
export function sectionOf<Name extends Own>(
    rules: Rules,
    name: Name,
): Shared & Rules[Name] {
    return { ...shared(rules), ...rules[name] };
}

/** Whether a language section is enabled, by itself or by the shared rules. */
export function enabledIn(rules: Rules, name: Own): boolean {
    return rules[name].enabled ?? rules.enabled;
}

const endings = { auto: EOL, cr: "\r", crlf: "\r\n", lf: "\n" };

/** Text with the line endings of the rules. */
export function withEndings(text: string, { lineEnding }: Shared): string {
    return text.replace(/\r\n|\r|\n/g, endings[lineEnding]);
}

/** Printed text with the final newline and the line endings of the rules. */
export function finish(text: string, rules: Shared): string {
    const source = text.replace(/(?:\r\n|\r|\n)*$/, "");
    const newline = rules.trailingNewline && source ? "\n" : "";
    return withEndings(source + newline, rules);
}

/** A parse error as a FormatError, with the line and column it happened at. */
export function located(error: ParseError, source: string): FormatError {
    const lines = new Lines(source);
    const { position } = error;
    return new FormatError(
        `${lines.line(position)}:${lines.column(position)} ${error.message}`,
    );
}

/** Whether an error is a printer refusing to lose a comment. */
export function lost(error: unknown): error is Error {
    return (
        error instanceof Error &&
        error.message.startsWith("Comment would be lost")
    );
}
