/**
 * A throwaway git repository for the tests of release.ts, made before each
 * test, and helpers to write manifests, commit and tag in it.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { development } from "../../release.ts";

export let root: string;

export const git = (...args: string[]) =>
    execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();

export const file = (path: string, text: string) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
};

export const manifest = (dir: string, name: string, extra: object = {}) =>
    file(
        `${dir}/package.json`,
        `${JSON.stringify({ name, version: development, ...extra }, null, 4)}\n`,
    );

export const commit = (message: string, path = "README.md") => {
    file(path, `${message}\n${Math.random()}\n`);
    git("add", "-A");
    git("commit", "-q", "-m", message);
};

export const tag = (name: string) => git("tag", "-a", name, "-m", name);

/** Makes the repository before each test and removes it after. */
export function useRepository() {
    beforeAll(() => {
        // a committer for the commits and annotated tags of the tests
        for (const kind of ["AUTHOR", "COMMITTER"]) {
            process.env[`GIT_${kind}_NAME`] = "test";
            process.env[`GIT_${kind}_EMAIL`] = "test@example.org";
        }
        process.env.GIT_CONFIG_NOSYSTEM = "1";
    });
    beforeEach(() => {
        root = mkdtempSync(join(tmpdir(), "release-"));
        git("init", "-q", "-b", "main");
        file("package.json", '{ "name": "root", "private": true }\n');
        manifest("shared/config", "@x/config");
        manifest("packages/b", "@x/b");
        manifest("packages/a", "@x/a", {
            dependencies: { "@x/config": "workspace:^" },
        });
        manifest("packages/hidden", "@x/hidden", { private: true });
        commit("chore: start");
        for (const name of ["@x/config@0.3.0", "@x/a@0.9.0", "@x/b@1.2.0"])
            tag(name);
    });
    afterEach(() => rmSync(root, { recursive: true, force: true }));
}
