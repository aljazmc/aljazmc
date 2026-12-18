/** Something that can fail with an error, like the runner of a test file. */
export interface Failable {
    /** Takes an error, returns false when nothing is running to fail. */
    fail(error: unknown): boolean;
}

type Listener = (error: unknown) => void;

/**
 * Errors thrown outside of tests, like from a forgotten timer. They fail the
 * test running then, or else are kept for the file.
 */
export default class Stray {
    readonly #errors: unknown[] = [];
    /** What the errors fail while it runs. */
    target: Failable | undefined;
    readonly #listener: Listener = (error) => {
        // a run within a run, like testero testing itself, shares the
        // process: only the innermost one, the one running now, takes them
        if (Stray.#listeners().at(-1) !== this.#listener) return;
        if (!this.target?.fail(error)) this.#errors.push(error);
    };

    /** Starts catching the errors of the process. */
    listen(): void {
        Stray.#listeners().push(this.#listener);
        process.on("uncaughtException", this.#listener);
        process.on("unhandledRejection", this.#listener);
    }

    /** Stops catching them. */
    close(): void {
        process.off("uncaughtException", this.#listener);
        process.off("unhandledRejection", this.#listener);
        const listeners = Stray.#listeners();
        listeners.splice(listeners.indexOf(this.#listener), 1);
    }

    /** The errors kept since the last call. */
    take(): unknown[] {
        return this.#errors.splice(0);
    }

    /**
     * The listeners of the runs in progress, innermost last. Kept on
     * globalThis, as nested runs may come from different copies of this module.
     */
    static #listeners(): Listener[] {
        const key = Symbol.for("@aljazmc/testero.runs");
        const global = globalThis as { [key]?: Listener[] };
        global[key] ??= [];
        return global[key];
    }
}
