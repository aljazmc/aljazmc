/** A temporary project for each test, and testero run in it. */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Config from "@aljazmc/config";
import defaults from "../../src/config.ts";
import Reporter from "../../src/reporter.ts";
import Testero, { type Options } from "../../src/testero.ts";

export let root: string;

export const write = (file: string, text: string) => {
    mkdirSync(join(root, file, ".."), { recursive: true });
    writeFileSync(join(root, file), text);
};

/** Runs testero in the temporary project, returns whether it passed and what it printed. */
export const testero = async (options: Partial<Options> = {}) => {
    const config = await Config.load("testero", defaults, root);
    let output = "";
    const reporter = new Reporter(root, {
        color: false,
        verbose: true,
        write: (text) => {
            output += text;
        },
    });
    const passed = await new Testero(
        config,
        { ...config.rules, patterns: [], ...options },
        reporter,
    ).run();
    return { passed, output };
};

/** Makes the project before each test and removes it after. */
export function useProject() {
    beforeEach(() => {
        root = mkdtempSync(join(tmpdir(), "testero-e2e-"));
        write(
            "src/math.ts",
            "export const add = (a: number, b: number): number => a + b;\n",
        );
    });
    afterEach(() => rmSync(root, { recursive: true, force: true }));
}
