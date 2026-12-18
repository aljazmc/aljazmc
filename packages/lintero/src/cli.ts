import { existsSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import Config from "@aljazmc/config";
import type { Project } from "./analysis/settings.js";
import defaults from "./config.js";
import { lintFiles } from "./files.js";
import Lintero from "./lintero.js";
import all from "./rules/index.js";
import type { Rules } from "./rules.js";

/** The files of a project that rules read, like `turbo.json`. */
class ProjectFiles implements Project {
    readonly turbo: unknown;
    /** Problems with the files, reported with the diagnostics. */
    readonly problems: string[] = [];
    readonly #root: string;

    constructor(root: string) {
        this.#root = root;
        this.turbo = this.#json("turbo.json", "turbo.jsonc");
    }

    /** The text of a file of the project, undefined when it does not exist. */
    readonly read = (file: string): string | undefined => {
        const path = join(this.#root, file);
        return existsSync(path) ? readFileSync(path, "utf8") : undefined;
    };

    /** Reads a JSON file, also with comments and trailing commas like `turbo.jsonc`. */
    #json(...names: string[]): unknown {
        for (const name of names) {
            const path = join(this.#root, name);
            if (!existsSync(path)) continue;
            const text = readFileSync(path, "utf8")
                .replace(
                    /("(?:[^"\\]|\\.)*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g,
                    (_, string) => string ?? "",
                )
                .replace(/,(\s*[}\]])/g, "$1");
            try {
                return JSON.parse(text);
            } catch (error) {
                this.problems.push(
                    `error: ${name}: ${error instanceof Error ? error.message : String(error)}, linted without it.`,
                );
                return undefined;
            }
        }
    }
}

/**
 * The linter of each file: domains and the module type come from the
 * closest package.json, one that is not valid JSON, like a test fixture,
 * gives the defaults.
 */
class Linters {
    /** The linter without a package.json. */
    readonly default: Lintero;
    readonly #config: Config<Rules>;
    readonly #project: Project;
    readonly #log: (line: string) => void;
    readonly #byManifest = new Map<string, Lintero>();

    constructor(
        config: Config<Rules>,
        project: Project,
        log: (line: string) => void,
    ) {
        this.#config = config;
        this.#project = project;
        this.#log = log;
        this.default = new Lintero(config.rules, {}, all, project);
    }

    /** The linter of a file, relative to the root. */
    readonly for = (file: string): Lintero => {
        const root = this.#config.root;
        let directory = dirname(join(root, file));
        while (!existsSync(join(directory, "package.json"))) {
            const parent = dirname(directory);
            if (parent === directory || !parent.startsWith(root))
                return this.default;
            directory = parent;
        }
        const manifest = join(directory, "package.json");
        let found = this.#byManifest.get(manifest);
        if (!found) {
            try {
                found = new Lintero(
                    this.#config.rules,
                    JSON.parse(readFileSync(manifest, "utf8")),
                    all,
                    this.#project,
                );
            } catch (error) {
                this.#log(
                    `warn: ${relative(root, manifest)}: ${error instanceof Error ? error.message : String(error)}, its files are linted without its domains.`,
                );
                found = this.default;
            }
            this.#byManifest.set(manifest, found);
        }
        return found;
    };
}

/** The lintero command line, run in a directory, printing lines to a log. */
export default class Cli {
    readonly #log: (line: string) => void;
    readonly #directory: string;

    constructor(
        log: (line: string) => void = (line) => console.log(line),
        directory = process.cwd(),
    ) {
        this.#log = log;
        this.#directory = directory;
    }

    /**
     * Lints, with `--write` fixing first, the files and folders given, all
     * without them, and returns the exit code.
     */
    async run(argv: string[]): Promise<number> {
        const config = await Config.load("lintero", defaults, this.#directory);
        const project = new ProjectFiles(config.root);
        const linters = new Linters(config, project, this.#log);

        let within: (file: string) => boolean;
        try {
            within = config.within(
                argv.filter((arg) => !arg.startsWith("-")),
                this.#directory,
            );
        } catch (error) {
            this.#log(
                `error: ${error instanceof Error ? error.message : error}`,
            );
            return 1;
        }

        for (const problem of project.problems) this.#log(problem);
        const counts = lintFiles(
            config.sources(
                (file) => within(file) && linters.default.lints(file),
            ),
            linters.for,
            {
                write: argv.includes("--write"),
                unsafe: argv.includes("--unsafe"),
                log: this.#log,
            },
        );
        counts.error += project.problems.length;

        this.#log(
            `Found ${counts.error} errors, ${counts.warn} warnings and ${counts.info} infos.`,
        );
        return counts.error > 0 ? 1 : 0;
    }
}
