import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type Config from "@aljazmc/config";
import { Includes } from "@aljazmc/config";
import Coverage from "./coverage.js";
import TestFile from "./file.js";
import Reporter, { type FileResult } from "./reporter.js";
import type { Rules } from "./rules.js";
import Stray from "./stray.js";
import Tracked from "./tracked.js";
import Transformer from "./transformer.js";

/** The rules, with what the command line adds to them. */
export interface Options extends Rules {
    /** Runs only test files whose path matches one of these regular expressions. */
    patterns: string[];
    /** Runs only tests whose full name matches. */
    namePattern?: RegExp | undefined;
}

/** Finds test files, then compiles, runs and reports them one after another. */
export default class Testero {
    readonly #config: Config<Rules>;
    readonly #options: Options;
    readonly #reporter: Reporter;

    constructor(
        config: Config<Rules>,
        options: Options,
        reporter = new Reporter(config.root, { verbose: options.verbose }),
    ) {
        this.#config = config;
        this.#options = options;
        this.#reporter = reporter;
    }

    /** The test files to run, relative to the root. */
    files(): string[] {
        const includes = new Includes(this.#options.testMatch, "testMatch");
        const patterns = this.#options.patterns.map(
            (pattern) => new RegExp(pattern),
        );
        return [...this.#config.files()]
            .filter(
                (file) =>
                    includes.matches(file) &&
                    (patterns.length === 0 ||
                        patterns.some((pattern) => pattern.test(file))),
            )
            .sort();
    }

    /** Runs every test file, returns whether all of them passed. */
    async run(): Promise<boolean> {
        const start = performance.now();
        const files = this.files();
        if (files.length === 0) {
            this.#reporter.none(this.#options.patterns);
            return this.#options.passWithNoTests;
        }

        const tracked = new Tracked(
            this.#config.ignore,
            this.#options.testMatch,
            this.#options.collectCoverageFrom,
        );
        const coverage = this.#options.collectCoverage
            ? new Coverage(this.#config.root, tracked.matches)
            : undefined;
        await coverage?.start();

        process.setSourceMapsEnabled(true);
        const stray = new Stray();
        stray.listen();
        const transformer = new Transformer(coverage !== undefined);
        const runner = new TestFile(this.#options, stray);
        const results: FileResult[] = [];
        try {
            for (const file of files) {
                const result = await runner.run(file, () =>
                    transformer.compile(join(this.#config.root, file)),
                );
                results.push(result);
                this.#reporter.file(result);
                if (this.#options.bail && Reporter.failed(result)) break;
            }
        } finally {
            transformer.dispose();
            stray.close();
        }

        if (coverage) await this.#cover(coverage, transformer, tracked);
        this.#reporter.summary(results, performance.now() - start);
        return !results.some(Reporter.failed);
    }

    /** Reports the coverage of the run, and writes it to `lcov.info`. */
    async #cover(
        coverage: Coverage,
        transformer: Transformer,
        tracked: Tracked,
    ): Promise<void> {
        const covered = await coverage.collect(
            transformer.bundles,
            tracked.explicit
                ? [...this.#config.files()].filter(
                      (file) =>
                          Transformer.loader(file) !== undefined &&
                          tracked.matches(file),
                  )
                : [],
        );
        this.#reporter.coverage(covered);
        const directory = join(
            this.#config.root,
            this.#options.coverageDirectory,
        );
        mkdirSync(directory, { recursive: true });
        writeFileSync(
            join(directory, "lcov.info"),
            Coverage.lcov(this.#config.root, covered),
        );
    }
}
