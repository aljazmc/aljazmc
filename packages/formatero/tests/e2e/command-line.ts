/**
 * The command line as it is published, built by `yarn b:formatero`, run in
 * projects of its own like a user runs it.
 */
import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const main = join(import.meta.dirname, "../../bin/main.js");

/** What the command line printed and how it exited. */
export interface Run {
    output: string;
    code: number;
}

/** Runs formatero in a folder. */
export const formatero = (cwd: string, args: string[]) =>
    new Promise<Run>((resolve) => {
        execFile(
            process.execPath,
            [main, ...args],
            { cwd, maxBuffer: 1 << 26 },
            (error, stdout) =>
                resolve({
                    output: stdout,
                    code: error ? Number(error.code ?? 1) : 0,
                }),
        );
    });

let root: string | undefined;

/** Writes the files into a new folder, removed after each test. */
export const project = (files: Record<string, string>) => {
    root ??= mkdtempSync(join(tmpdir(), "formatero-"));
    const directory = mkdtempSync(join(root, "project-"));
    for (const [name, text] of Object.entries(files)) {
        mkdirSync(dirname(join(directory, name)), { recursive: true });
        writeFileSync(join(directory, name), text);
    }
    return directory;
};

/** Registers the removal of the projects. */
export function useProjects() {
    afterEach(() => {
        if (root) rmSync(root, { recursive: true, force: true });
        root = undefined;
    });
}
