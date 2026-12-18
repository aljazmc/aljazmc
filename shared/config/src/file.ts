import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

/** The config file of a tool, `<name>.config.ts` or `.js`, in a root. */
export default class ConfigFile {
    static readonly extensions = ["ts", "js"];

    readonly #name: string;
    readonly #root: string;

    constructor(name: string, root: string) {
        this.#name = name;
        this.#root = root;
    }

    /** The file name with an extension, like `lintero.config.ts`. */
    named(extension: string): string {
        return `${this.#name}.config.${extension}`;
    }

    /** The name of the config file there is, undefined without one. */
    find(): string | undefined {
        return ConfigFile.extensions
            .map((extension) => this.named(extension))
            .find((file) => existsSync(join(this.#root, file)));
    }

    /** What a config file exports by default, checked to have the shape of the defaults. */
    async read(file: string): Promise<unknown> {
        const { default: options } = await import(
            pathToFileURL(join(this.#root, file)).href
        );
        ConfigFile.#check(file, options);
        return options;
    }

    /** Writes a value to a new config file, unless there is one already. Returns its name. */
    write(value: unknown, extension = "ts"): string {
        if (!ConfigFile.extensions.includes(extension))
            throw new Error(
                `Unknown config file type ${extension}, use ts or js.`,
            );
        const existing = this.find();
        if (existing) throw new Error(`${existing} already exists.`);

        const file = this.named(extension);
        writeFileSync(
            join(this.#root, file),
            `export default ${ConfigFile.#literal(value)};\n`,
        );
        return file;
    }

    /** Fails clearly on a config file that does not export the shape of the defaults. */
    static #check(file: string, options: unknown): void {
        if (options === undefined) return;
        if (options?.constructor !== Object)
            throw new Error(
                `${file} must export default an object, like { ignore: [], rules: {} }, not ${Array.isArray(options) ? "an array" : typeof options}.`,
            );
        const { ignore } = options as { ignore?: unknown };
        if (
            ignore !== undefined &&
            !(
                Array.isArray(ignore) &&
                ignore.every((item) => typeof item === "string")
            )
        )
            throw new Error(`${file}: ignore must be a list of strings.`);
    }

    /** A value as JavaScript source, objects one property per line, short arrays on one line. */
    static #literal(value: unknown, indent = ""): string {
        const inner = `${indent}    `;
        const lines = (items: string[], open: string, close: string) =>
            items.length === 0
                ? `${open}${close}`
                : `${open}\n${items.map((item) => `${inner}${item},\n`).join("")}${indent}${close}`;

        if (Array.isArray(value)) {
            const items = value.map((item) => ConfigFile.#literal(item, inner));
            const line = `[${items.join(", ")}]`;
            return line.length <= 60 && !line.includes("\n")
                ? line
                : lines(items, "[", "]");
        }
        if (value?.constructor === Object)
            return lines(
                Object.entries(value).map(
                    ([key, item]) =>
                        `${/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)}: ${ConfigFile.#literal(item, inner)}`,
                ),
                "{",
                "}",
            );
        return JSON.stringify(value);
    }
}
