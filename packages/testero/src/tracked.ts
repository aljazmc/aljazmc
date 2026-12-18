import { isAbsolute } from "node:path";
import { Includes } from "@aljazmc/config";

/** Paths a config file leaves out, like `node_modules`. */
export interface Ignore {
    matches(path: string): boolean;
}

/**
 * The files coverage is reported for, relative to the root: ones of the
 * project, not test files nor installed, and in collectCoverageFrom when it
 * is set.
 */
export default class Tracked {
    readonly #ignore: Ignore;
    readonly #testMatch: string[];
    readonly #from: string[];
    /** Made when first needed. */
    #includes: { tests: Includes; from: Includes | undefined } | undefined;

    constructor(ignore: Ignore, testMatch: string[], from: string[]) {
        this.#ignore = ignore;
        this.#testMatch = testMatch;
        this.#from = from;
    }

    /** Whether collectCoverageFrom names files, reported also when no test loads them. */
    get explicit(): boolean {
        return this.#from.length > 0;
    }

    /** Whether coverage is reported for a file, relative to the root. */
    readonly matches = (file: string): boolean => {
        if (file.startsWith("../") || isAbsolute(file)) return false;
        if (this.#ignore.matches(file)) return false;
        if (file.split("/").includes("node_modules")) return false;
        this.#includes ??= {
            tests: new Includes(this.#testMatch, "testMatch"),
            from: this.explicit
                ? new Includes(this.#from, "collectCoverageFrom")
                : undefined,
        };
        const { tests, from } = this.#includes;
        return !tests.matches(file) && (from?.matches(file) ?? true);
    };
}
