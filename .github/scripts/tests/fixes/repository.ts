/**
 * A throwaway git repository for the tests of fixes.ts, made before each test
 * with a first commit of a package and its test, and helpers to write,
 * commit and read in it.
 */
import { execFileSync } from "node:child_process";
import {
    existsSync,
    mkdirSync,
    mkdtempSync,
    readFileSync,
    rmSync,
    writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

export let root: string;

export const git = (...args: string[]) =>
    execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();

export const write = (files: Record<string, string>) => {
    for (const [path, text] of Object.entries(files)) {
        mkdirSync(dirname(join(root, path)), { recursive: true });
        writeFileSync(join(root, path), text);
    }
};

export const commit = (
    message: string,
    files: Record<string, string>,
    date = "2026-11-29T10:00:00Z",
) => {
    write(files);
    git("add", "-A");
    process.env.GIT_COMMITTER_DATE = date;
    process.env.GIT_AUTHOR_DATE = date;
    git("commit", "-q", "-m", message);
    return git("rev-parse", "HEAD");
};

export const read = (path: string) =>
    existsSync(join(root, path))
        ? readFileSync(join(root, path), "utf8")
        : undefined;

/** Makes the repository before each test and removes it after. */
export function useRepository() {
    beforeAll(() => {
        for (const kind of ["AUTHOR", "COMMITTER"]) {
            process.env[`GIT_${kind}_NAME`] = "test";
            process.env[`GIT_${kind}_EMAIL`] = "test@example.org";
        }
        process.env.GIT_CONFIG_NOSYSTEM = "1";
    });
    beforeEach(() => {
        root = mkdtempSync(join(tmpdir(), "fixes-"));
        git("init", "-q", "-b", "main");
        commit(
            "feat: start",
            {
                "packages/a/src/a.ts": "export const a = 1;\n",
                "packages/a/tests/unit/a.test.ts": "// a\n",
            },
            "2026-11-01T10:00:00Z",
        );
    });
    afterEach(() => {
        delete process.env.GIT_COMMITTER_DATE;
        delete process.env.GIT_AUTHOR_DATE;
        rmSync(root, { recursive: true, force: true });
    });
}
