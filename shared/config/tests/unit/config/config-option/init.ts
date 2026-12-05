/** Defaults of a tool, and `--config` run with them in the temporary root. */
import Config from "../../../../src/config.ts";
import { root } from "../root.ts";

export const defaults = {
    ignore: [".git", "node_modules"],
    rules: {
        enabled: true,
        width: 80,
        globals: [],
        domains: {},
        "content-type": null,
        patterns: [
            "**/__tests__/**/*.{js,jsx,ts,tsx}",
            "**/*.{spec,test}.{js,jsx,ts,tsx}",
        ],
    },
};

/** Runs --config with the arguments, collecting what it prints. */
export const init = (...argv: string[]) => {
    const { log, error } = console;
    const output: unknown[] = [];
    console.log = console.error = (message) => output.push(message);
    try {
        return {
            given: Config.init("tool", defaults, argv, root),
            output,
        };
    } finally {
        Object.assign(console, { log, error });
    }
};

/** Clears the exit code `--config` sets after each test. */
export function useInit() {
    afterEach(() => {
        process.exitCode = undefined;
    });
}
