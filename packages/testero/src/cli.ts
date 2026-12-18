import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { join, relative, sep } from "node:path";
import Config, { Pattern } from "@aljazmc/config";
import Arguments from "./arguments.js";
import defaults from "./config.js";
import type { Rules } from "./rules.js";
import Testero, { type Options } from "./testero.js";
import Transformer from "./transformer.js";
import Watcher, { Dependencies, type Run } from "./watcher.js";

/** Where the command line prints, the console by default. */
export interface Output {
    log(message: string): void;
    error(message: unknown): void;
}

/** The testero command line, run in a directory, printing to an output. */
export default class Cli {
    readonly #output: Output;
    readonly #directory: string;

    constructor(output: Output = console, directory = process.cwd()) {
        this.#output = output;
        this.#directory = directory;
    }

    /**
     * Runs a command line, after the program name, and returns its exit
     * code. Watch mode returns at once, the process goes on until it closes.
     */
    async run(argv: string[]): Promise<number> {
        try {
            const args = new Arguments(argv);
            if (args.help) {
                this.#output.log(Arguments.usage.trimEnd());
                return 0;
            }
            const config = await Config.load(
                "testero",
                defaults,
                this.#directory,
            );
            const options = args.options(config.rules);
            const testero = new Testero(config, options);

            if (args.listTests)
                for (const file of testero.files()) this.#output.log(file);
            else if (args.watch)
                new WatchMode(config, options, args, testero).start();
            else if (!(await testero.run())) return 1;
            return 0;
        } catch (error) {
            this.#output.error(error instanceof Error ? error.message : error);
            return 1;
        }
    }
}

/**
 * Reruns the tests when files change, each run a process of its own, which
 * starts with no modules loaded and leaves nothing behind.
 */
class WatchMode {
    readonly #config: Config<Rules>;
    readonly #options: Options;
    readonly #args: Arguments;
    readonly #testero: Testero;
    readonly #transformer = new Transformer();

    constructor(
        config: Config<Rules>,
        options: Options,
        args: Arguments,
        testero: Testero,
    ) {
        this.#config = config;
        this.#options = options;
        this.#args = args;
        this.#testero = testero;
    }

    start(): void {
        const root = this.#config.root;
        const dependencies = new Dependencies(async (file) =>
            (await this.#transformer.inputs(join(root, file))).map((input) =>
                relative(root, input).split(sep).join("/"),
            ),
        );
        const watcher = new Watcher({
            mode: this.#args.watch ?? "all",
            run: (files) => this.#spawn(files),
            related: (changed) =>
                dependencies.related(this.#testero.files(), changed),
            subscribe: (listener) => {
                const watching = watch(root, { recursive: true }, (_, name) => {
                    if (name) listener(name.split(sep).join("/"));
                });
                return () => watching.close();
            },
            ignores: this.#ignores(),
            input: process.stdin.isTTY ? process.stdin : undefined,
            clear: process.stdout.isTTY,
        });
        // closing lets the process end, which removes the compiled files
        process.on("exit", () => this.#transformer.dispose());
        for (const signal of ["SIGINT", "SIGTERM"] as const)
            process.once(signal, () => watcher.close());
        watcher.start();
    }

    /** Runs testero again in a process of its own, on some files or all. */
    #spawn(files: string[] | undefined): Run {
        const exactly = (file: string) =>
            `^${file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`;
        const child = spawn(
            process.execPath,
            [
                ...process.execArgv,
                process.argv[1] as string,
                ...this.#args.flags,
                ...(files?.map(exactly) ?? this.#args.patterns),
            ],
            { stdio: ["ignore", "inherit", "inherit"] },
        );
        return {
            done: new Promise((resolve) =>
                child.on("close", resolve).on("error", resolve),
            ),
            stop: () => child.kill(),
        };
    }

    /**
     * Changes that are left alone: of ignored files, of the coverage a run
     * writes, and of files other than sources and JSON, like Jest's
     * moduleFileExtensions.
     */
    #ignores(): (path: string) => boolean {
        const coverage = new Pattern(`/${this.#options.coverageDirectory}`);
        return (path) =>
            this.#config.ignore.matches(path) ||
            coverage.matches(path) ||
            (Transformer.loader(path) === undefined && !path.endsWith(".json"));
    }
}
