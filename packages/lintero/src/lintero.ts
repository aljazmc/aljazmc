import { Includes } from "@aljazmc/config";
import {
    type Language,
    Lines,
    language as languageOf,
    ParseError,
} from "@aljazmc/syntax";
import Context, { type Source } from "./analysis/context.js";
import Semantic from "./analysis/semantic.js";
import Settings, {
    type Active,
    type Manifest,
    type Project,
} from "./analysis/settings.js";
import superErrors from "./analysis/super.js";
import Suppressions from "./analysis/suppressions.js";
import organizeImports from "./assist/organize-imports.js";
import type { Document, Handler, Handlers } from "./documents/document.js";
import HtmlDocument from "./documents/html.js";
import { type Kind, kindOf, parseDocument, plain } from "./documents/index.js";
import all from "./rules/index.js";
import type { Edit, Fix, Rule, Rules, Severity } from "./rules.js";

export interface Diagnostic {
    file: string;
    start: number;
    end: number;
    line: number;
    column: number;
    /** Like `lint/suspicious/noDebugger`, `suppressions/unused` or `parse`. */
    category: string;
    severity: Severity;
    message: string;
    fix?: Fix & { kind: "safe" | "unsafe" };
}

export default class Lintero {
    readonly active: Active[];
    readonly #settings: Rules;
    readonly #manifest: Manifest;
    readonly #project: Project;
    readonly #includes: Includes;

    constructor(
        settings: Rules,
        manifest: Manifest = {},
        rules: Rule[] = all,
        project: Project = {},
    ) {
        this.#settings = settings;
        this.#manifest = manifest;
        this.#project = project;
        this.active = Settings.resolve(
            settings,
            rules,
            Settings.detect(manifest),
        );
        this.#includes = new Includes(settings.includes);
    }

    /** Whether the settings lint a file at all. */
    lints(file: string): boolean {
        if (!this.#settings.enabled) return false;
        const kind = kindOf(file);
        const language = kind === "script" ? languageOf(file) : plain;
        if (!language) return false;
        return (
            this.#section(kind, language).enabled &&
            this.#includes.matches(file)
        );
    }

    /** The settings of the language of a document, which can turn it off. */
    #section(kind: Kind, language: Language): { enabled: boolean } {
        if (kind === "css") return this.#settings.css;
        if (kind === "html") return this.#settings.html;
        if (kind === "md") return this.#settings.markdown;
        return language.json ? this.#settings.json : this.#settings.javascript;
    }

    lint(text: string, file: string): Diagnostic[] {
        if (!this.lints(file)) return [];
        const kind = kindOf(file);
        const language = kind === "script" ? languageOf(file) : plain;
        if (!language) return [];
        return this.#lint(text, file, kind, language);
    }

    #lint(
        text: string,
        file: string,
        kind: Kind,
        language: Language,
        embeddedBindings?: ReadonlySet<string>,
    ): Diagnostic[] {
        const lines = new Lines(text);
        const diagnostic = (
            start: number,
            end: number,
            category: string,
            severity: Severity,
            message: string,
        ): Diagnostic => ({
            file,
            start,
            end,
            line: lines.line(start),
            column: lines.column(start),
            category,
            severity,
            message,
        });

        let document: Document;
        try {
            document = parseDocument(kind, text, language);
        } catch (error) {
            if (!(error instanceof ParseError)) throw error;
            return [
                diagnostic(
                    error.position,
                    error.position,
                    "parse",
                    "error",
                    error.message,
                ),
            ];
        }

        const { parsed } = document;
        const source: Source = {
            file,
            text,
            language,
            program: parsed.program,
            ...document.trees,
            comments: parsed.comments,
            ...(embeddedBindings && { embeddedBindings }),
            settings: this.#settings,
            manifest: this.#manifest,
            project: this.#project,
            parents: new Map(),
        };
        const suppressions = new Suppressions(parsed.comments, lines, text);
        const diagnostics: Diagnostic[] = document.errors.map(
            ({ position, message }) =>
                diagnostic(position, position, "parse", "error", message),
        );
        // super where Biome's parser and syntax rules reject it, which stops nothing
        if (document.script)
            for (const { position, category, message } of superErrors(
                parsed.program,
            ))
                diagnostics.push(
                    diagnostic(
                        position,
                        position + "super".length,
                        category,
                        "error",
                        message,
                    ),
                );

        for (const { active, context } of this.#run(document, source)) {
            const { rule, severity, fix } = active;
            const category = `lint/${rule.group}/${rule.name}`;

            for (const report of context.reports) {
                const line = lines.line(report.start);
                if (suppressions.suppresses(category, line, report.instance))
                    continue;

                const result = diagnostic(
                    report.start,
                    report.end,
                    category,
                    severity,
                    report.message,
                );
                if (report.fix && fix !== "none")
                    result.fix = { ...report.fix, kind: fix };
                diagnostics.push(result);
            }
        }

        // like Biome, organizing imports is an assist action of modules
        const organize = this.#organizeImports();
        if (organize && document.script) {
            const organized = organizeImports(
                parsed.program,
                parsed.comments,
                text,
                organize.options,
            );
            const category = "assist/source/organizeImports";
            if (
                organized &&
                !suppressions.suppresses(
                    category,
                    lines.line(organized.report),
                    undefined,
                )
            )
                diagnostics.push({
                    ...diagnostic(
                        organized.report,
                        organized.report,
                        category,
                        organize.severity,
                        organized.message,
                    ),
                    fix: {
                        message: "Organize imports and exports.",
                        edits: [
                            {
                                start: organized.start,
                                end: organized.end,
                                text: organized.text,
                            },
                        ],
                        kind: "safe",
                    },
                });
        }

        // scripts in HTML are linted as files of their language
        if (document instanceof HtmlDocument)
            for (const diagnostic of this.#embedded(document, file, lines))
                if (
                    !suppressions.suppresses(
                        diagnostic.category,
                        diagnostic.line,
                        undefined,
                    )
                )
                    diagnostics.push(diagnostic);

        const known = new Set(
            this.active.map(({ rule }) => `lint/${rule.group}/${rule.name}`),
        );
        if (this.#organizeImports()) known.add("assist/source/organizeImports");
        // only rules lintero runs can tell whether a suppression is needed
        for (const suppression of suppressions.suppressions)
            if (
                !suppression.used &&
                suppression.categories.every((category) => known.has(category))
            )
                diagnostics.push(
                    diagnostic(
                        suppression.comment.start,
                        suppression.comment.end,
                        "suppressions/unused",
                        "warn",
                        "Suppression comment has no effect. Remove the suppression or make sure you are suppressing the correct rule.",
                    ),
                );
        for (const error of suppressions.errors)
            diagnostics.push(
                diagnostic(
                    error.start,
                    error.end,
                    "suppressions/parse",
                    "error",
                    error.message,
                ),
            );

        return diagnostics.sort(
            (a, b) => a.start - b.start || a.category.localeCompare(b.category),
        );
    }

    /** The severity and options of organizeImports, undefined when it is off. */
    #organizeImports():
        | {
              severity: Severity;
              options: {
                  sortBareImports: boolean;
                  identifierOrder: "natural" | "lexicographic";
              };
          }
        | undefined {
        const assist = this.#settings.assist;
        const setting = assist?.actions?.source?.organizeImports ?? "on";
        if (assist?.enabled === false) return;
        const level = typeof setting === "string" ? setting : setting.level;
        if (level === "off") return;
        const options =
            typeof setting === "string" ? {} : (setting.options ?? {});
        return {
            // unorganized imports fail a check, like with Biome
            severity: level === "on" ? "error" : level,
            options: {
                sortBareImports: options.sortBareImports ?? false,
                identifierOrder: options.identifierOrder ?? "natural",
            },
        };
    }

    /** Applies safe fixes, and unsafe ones too when asked, until none apply. */
    fix(text: string, file: string, unsafe = false): string {
        let current = text;

        for (let pass = 0; pass < 10; pass++) {
            const edits: Edit[] = [];
            for (const { fix } of this.lint(current, file)) {
                if (!fix || (fix.kind === "unsafe" && !unsafe)) continue;
                const overlaps = fix.edits.some((edit) =>
                    edits.some(
                        (other) =>
                            (edit.start < other.end &&
                                other.start < edit.end) ||
                            edit.start === other.start,
                    ),
                );
                if (!overlaps) edits.push(...fix.edits);
            }
            if (edits.length === 0) break;

            for (const edit of edits.sort((a, b) => b.start - a.start))
                current =
                    current.slice(0, edit.start) +
                    edit.text +
                    current.slice(edit.end);
        }

        return current;
    }

    /** The diagnostics of the scripts and styles of an HTML file, at their place in it. */
    #embedded(
        document: HtmlDocument,
        file: string,
        lines: Lines,
    ): Diagnostic[] {
        const bindings = document.bindings();
        const diagnostics: Diagnostic[] = [];
        for (const { kind, content } of document.embedded()) {
            const css = kind === "css";
            const language = {
                json: kind === "json",
                typescript: false,
                jsx: false,
            };
            if (!this.#section(css ? "css" : "script", language).enabled)
                continue;
            const offset = content.start;
            const local = new Lines(content.value);
            for (const diagnostic of this.#lint(
                content.value,
                file,
                css ? "css" : "script",
                language,
                css ? undefined : bindings,
            )) {
                const start = diagnostic.start + offset;
                const line = lines.line(start);
                const column = lines.column(start);
                // parse errors name their position in the script, it is in the file
                const message =
                    diagnostic.category === "parse"
                        ? diagnostic.message.replace(
                              /\((\d+):(\d+)\)$/,
                              (whole, row: string, col: string) =>
                                  Number(row) ===
                                      local.line(diagnostic.start) &&
                                  Number(col) === local.column(diagnostic.start)
                                      ? `(${line}:${column})`
                                      : whole,
                          )
                        : diagnostic.message;
                diagnostics.push({
                    ...diagnostic,
                    message,
                    start,
                    end: diagnostic.end + offset,
                    line,
                    column,
                    ...(diagnostic.fix && {
                        fix: {
                            ...diagnostic.fix,
                            edits: diagnostic.fix.edits.map((edit) => ({
                                ...edit,
                                start: edit.start + offset,
                                end: edit.end + offset,
                            })),
                        },
                    }),
                });
            }
        }
        return diagnostics;
    }

    /** Runs the rules for the document's language in one traversal. */
    #run(
        document: Document,
        source: Source,
    ): { active: Active; context: Context }[] {
        let semantic: Semantic | undefined;
        const lazy = () => {
            semantic ??= new Semantic(
                source.program,
                source.text,
                /\.d\.[cm]?ts$/.test(source.file),
            );
            return semantic;
        };

        const handlers: Handlers = { enter: new Map(), leave: new Map() };
        const runs = this.active
            .filter(({ rule }) => document.runs(rule))
            .map((active) => {
                const context = new Context(source, active.options, lazy);
                const visitor = active.rule.create(context);
                for (const [key, handler] of Object.entries(visitor) as [
                    string,
                    Handler,
                ][]) {
                    const [type, exit] = key.split(":") as [string, string?];
                    const map = exit ? handlers.leave : handlers.enter;
                    // in the order of the rules, without copying each time
                    const list = map.get(type);
                    if (list) list.push(handler);
                    else map.set(type, [handler]);
                }
                return { active, context };
            });

        if (runs.length > 0) document.traverse(handlers, source.parents);
        return runs;
    }
}
