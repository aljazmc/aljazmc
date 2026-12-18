import Collector from "./collector.js";
import Expect from "./expect/expect.js";
import Globals from "./globals.js";
import Mocks from "./mock.js";
import type { FileResult } from "./reporter.js";
import type { Rules } from "./rules.js";
import Runner, { type Settings } from "./runner.js";
import type Stray from "./stray.js";

/** What running a test file needs of the options. */
export type FileOptions = Pick<
    Rules,
    "testTimeout" | "clearMocks" | "resetMocks" | "restoreMocks"
> & { namePattern?: RegExp | undefined };

/** Imports a compiled test file with its globals, then runs its tests. */
export default class TestFile {
    readonly #options: FileOptions;
    readonly #stray: Stray;

    /** The stray errors go to the test running then, or to the file. */
    constructor(options: FileOptions, stray: Stray) {
        this.#options = options;
        this.#stray = stray;
    }

    /**
     * Runs a test file, its path relative to the root, by importing the
     * module that `compile` gives the URL of.
     */
    async run(
        file: string,
        compile: () => Promise<string>,
    ): Promise<FileResult> {
        const start = performance.now();
        const finish = (results: FileResult["results"], errors: unknown[]) => {
            errors.push(...this.#stray.take());
            // spies on shared objects, like console, must not outlive their file
            Mocks.restoreAll();
            Mocks.forget();
            return {
                file,
                results,
                errors,
                duration: performance.now() - start,
            };
        };

        const collector = new Collector();
        const expect = new Expect();
        const settings = this.#settings(expect);
        Globals.install(collector, expect, settings);

        try {
            await import(await compile());
        } catch (error) {
            return finish([], [error]);
        } finally {
            collector.close();
        }

        if ([...collector.root.tests()].length === 0)
            return finish(
                [],
                [new Error("Your test suite must contain at least one test.")],
            );

        const runner = new Runner(settings);
        this.#stray.target = runner;
        try {
            const { results, errors } = await runner.run(collector.root);
            return finish(results, errors);
        } finally {
            this.#stray.target = undefined;
        }
    }

    /** The settings of the runner, which `testero.setTimeout` changes. */
    #settings(expect: Expect): Settings {
        const { restoreMocks, resetMocks, clearMocks } = this.#options;
        return {
            timeout: this.#options.testTimeout,
            namePattern: this.#options.namePattern,
            beforeTest: () => {
                expect.reset();
                if (restoreMocks) Mocks.restoreAll();
                else if (resetMocks) Mocks.resetAll();
                else if (clearMocks) Mocks.clearAll();
            },
            afterTest: () => expect.verify(),
        };
    }
}
