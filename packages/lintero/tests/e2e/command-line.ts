/**
 * The command line as it is published, built by `yarn b:lintero`, run in
 * projects of its own like a user runs it.
 */
import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const main = join(import.meta.dirname, "../../bin/main.js");

/** What the command line printed, a diagnostic a line, and how it exited. */
export interface Run {
    lines: string[];
    fixed: boolean;
    code: number;
}

/** Runs lintero in a folder. */
export const lintero = (cwd: string, args: string[]) =>
    new Promise<Run>((resolve) => {
        execFile(
            process.execPath,
            [main, ...args],
            { cwd, maxBuffer: 1 << 26 },
            (error, stdout) => {
                // messages may have lines of their own, a diagnostic starts with its severity
                const printed = stdout
                    .replace(/\n$/, "")
                    .split(/\n(?=(?:error|warn|info|fixed): |Found \d)/);
                resolve({
                    lines: printed
                        .filter((text) => /^(error|warn|info): /.test(text))
                        .sort(),
                    fixed: printed.some((text) => text.startsWith("fixed: ")),
                    code: error ? Number(error.code ?? 1) : 0,
                });
            },
        );
    });

let root: string | undefined;

/** Writes the files and a config of the rules into a new folder, removed after each test. */
export const project = (files: Record<string, string>, rules: object) => {
    root ??= mkdtempSync(join(tmpdir(), "lintero-"));
    const directory = mkdtempSync(join(root, "project-"));
    const all = {
        ...files,
        "lintero.config.js": `export default ${JSON.stringify({ rules })};\n`,
    };
    for (const [name, text] of Object.entries(all)) {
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
