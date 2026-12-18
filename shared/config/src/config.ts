import { existsSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import ConfigFile from "./file.js";
import Ignore from "./ignore.js";
import Tree, { type Source } from "./tree.js";

export type { Source };

export interface Options<Rules extends object = object> {
    ignore: string[];
    rules: Rules;
}

/**
 * The settings of a tool, from its config file over its defaults, and the
 * files of the project they apply to.
 */
export default class Config<Rules extends object = object> {
    static readonly extensions = ConfigFile.extensions;

    readonly root: string;
    readonly ignore: Ignore;
    readonly rules: Rules;
    /** What the config file set, before the defaults were merged in. */
    readonly custom: Partial<Options<Rules>>;
    /**
     * Reports files and folders that are left out, like a broken symlink, an
     * unreadable folder or a file that is not UTF-8, as a warning by default.
     */
    warn: (message: string) => void = (message) =>
        console.log(`warn: ${message}`);
    readonly #tree: Tree;

    constructor(
        options: Options<Rules>,
        root: string = process.cwd(),
        custom: Partial<Options<Rules>> = {},
    ) {
        this.root = root;
        this.ignore = new Ignore(options.ignore);
        this.rules = options.rules;
        this.custom = custom;
        // warnings go to warn as it is when they happen, it may be replaced
        this.#tree = new Tree(root, this.ignore, (message) =>
            this.warn(message),
        );
    }

    /** The config of a tool: its config file in the root over the defaults, or the defaults. */
    static async load<Rules extends object>(
        name: string,
        defaults: Options<Rules>,
        root: string = process.cwd(),
    ): Promise<Config<Rules>> {
        const file = new ConfigFile(name, root);
        const found = file.find();
        if (found === undefined) return new Config(defaults, root);

        const options = (await file.read(found)) as Partial<Options<Rules>>;
        return new Config(Config.merge(defaults, options), root, options);
    }

    /** Handles `--config`, writing the defaults to a TypeScript config file, or with `--config js` a JavaScript one. Returns whether it was given. */
    static init(
        name: string,
        defaults: Options,
        argv: string[] = process.argv.slice(2),
        root: string = process.cwd(),
    ): boolean {
        const index = argv.findIndex(
            (arg) => arg === "--config" || arg.startsWith("--config="),
        );
        if (index === -1) return false;

        // `--config js` or `--config=js`
        const [, inline] = (argv[index] as string).split(/=(.*)/s);
        const next = inline ?? argv[index + 1];
        const extension =
            next === undefined || next === "" || next.startsWith("-")
                ? "ts"
                : next;
        try {
            console.log(
                `created: ${Config.export(name, defaults, extension, root)}`,
            );
        } catch (error) {
            console.error(error instanceof Error ? error.message : error);
            process.exitCode = 1;
        }
        return true;
    }

    /** Writes the defaults to `<name>.config.<extension>` in the root, unless a config file is there already. */
    static export(
        name: string,
        defaults: Options,
        extension = "ts",
        root: string = process.cwd(),
    ): string {
        return new ConfigFile(name, root).write(defaults, extension);
    }

    /** Deep merges plain objects, anything else in override replaces base. */
    static merge<T>(base: T, override: unknown): T {
        const plain = (value: unknown): value is Record<string, unknown> =>
            value?.constructor === Object;

        if (!plain(base) || !plain(override)) return (override ?? base) as T;

        const merged: Record<string, unknown> = { ...base };
        for (const [key, value] of Object.entries(override))
            merged[key] = Config.merge(base[key], value);

        return merged as T;
    }

    /**
     * Whether a file, relative to the root, is one of some paths or in one
     * of them, like the paths a tool is given on its command line, relative
     * to `base`. Without paths, every file is. A path that does not exist is
     * an error.
     */
    within(
        paths: readonly string[],
        base: string = process.cwd(),
    ): (file: string) => boolean {
        if (paths.length === 0) return () => true;
        const relatives = paths.map((path) => {
            const absolute = resolve(base, path);
            if (!existsSync(absolute))
                throw new Error(`${path}: no such file or folder.`);
            return relative(this.root, absolute).split(sep).join("/");
        });
        return (file) =>
            relatives.some(
                (path) =>
                    path === "" || file === path || file.startsWith(`${path}/`),
            );
    }

    /**
     * The files that are not ignored, relative to the root. Symlinks are
     * followed, a folder by every path to it, but not into a folder it is in,
     * which would never end; broken symlinks and unreadable folders are
     * reported and left out, like pipes and other special files.
     */
    *files(directory = ""): Generator<string> {
        yield* this.#tree.files(directory);
    }

    /**
     * Text files that are not ignored and that accepts takes. Binaries, with
     * a NUL byte, are skipped; files that are not UTF-8 are reported and
     * skipped, as writing them back as UTF-8 would change their text.
     */
    *sources(
        accepts: (file: string) => boolean = () => true,
    ): Generator<Source> {
        yield* this.#tree.sources(accepts);
    }
}
