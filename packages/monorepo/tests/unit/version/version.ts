/**
 * A repository for the tests of `monorepo version`, a root package, two in
 * packages/ and a shared workspace, and helpers to change, commit and
 * version them.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import defaults from "../../../src/config.ts";
import type Git from "../../../src/git.ts";
import Monorepo from "../../../src/monorepo.ts";
import type { Rules } from "../../../src/rules.ts";
import { repository } from "../repository.ts";

export let root: string;
export let git: Git;
export let origin: Git;

export const write = (file: string, text: string) => {
    mkdirSync(dirname(join(root, "work", file)), { recursive: true });
    writeFileSync(join(root, "work", file), text);
};

export const manifest = (name: string, version: string, extra = {}) =>
    `${JSON.stringify({ name, version, ...extra }, null, 4)}\n`;

export const commit = (file: string, subject: string, body = "") => {
    write(file, `${subject}\n`);
    git.run(["add", "--", file]);
    git.run(["commit", "-q", "-m", body ? `${subject}\n\n${body}` : subject]);
};

export const version = (file: string) =>
    JSON.parse(readFileSync(join(root, "work", file), "utf8")).version;

export const monorepo = (rules: Partial<Rules> = {}, ignore?: string[]) =>
    new Monorepo(
        join(root, "work"),
        { ...defaults.rules, packages: [".", "packages/*"], ...rules },
        ignore,
    );

export const plan = (rules: Partial<Rules> = {}, ignore?: string[]) =>
    monorepo(rules, ignore)
        .version()
        .releases.map(({ name, from, to, level, tag }) => ({
            name,
            from,
            to,
            level,
            tag,
        }));

/** Makes the repository before each test and removes it after. */
export function useVersion() {
    /**
     * A root package at 1.0.0, packages a at 0.1.0, depending on the shared
     * workspace, and b at 1.2.3, each released and tagged, pushed to origin.
     */
    beforeEach(() => {
        ({ root, git, origin } = repository());

        write("package.json", manifest("root", "1.0.0", { private: true }));
        write(
            "packages/a/package.json",
            manifest("@x/a", "0.1.0", {
                devDependencies: { "@x/shared": "workspace:*" },
            }),
        );
        write("packages/b/package.json", manifest("@x/b", "1.2.3"));
        write("shared/s/package.json", manifest("@x/shared", "0.0.0"));
        write("node_modules/c/package.json", manifest("c", "1.0.0"));
        write(".gitignore", "node_modules\n");
        git.run(["add", "."]);
        git.run(["commit", "-q", "-m", "feat: packages"]);
        for (const tag of ["v1.0.0", "@x/a@0.1.0", "@x/b@1.2.3"])
            git.run(["tag", "-a", tag, "-m", tag]);
        git.run(["push", "-q", "origin", "main", "--tags"]);
    });
    afterEach(() => rmSync(root, { recursive: true, force: true }));
}
