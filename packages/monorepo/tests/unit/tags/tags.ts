/**
 * A repository for the tests of `monorepo tags`, its tags pushed and then
 * rebased, and helpers to commit in it and run monorepo there.
 */
import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import defaults from "../../../src/config.ts";
import type Git from "../../../src/git.ts";
import Monorepo from "../../../src/monorepo.ts";
import { repository } from "../repository.ts";

export let root: string;
export let git: Git;
export let origin: Git;
export let time = 1_700_000_000;

/** Commits a file change with its own author date. */
export const commit = (file: string, text: string, subject: string): string => {
    writeFileSync(join(root, "work", file), text);
    git.run(["add", file]);
    const date = `${time++} +0000`;
    git.run(["commit", "-q", "-m", subject], {
        env: { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date },
    });
    return git.run(["rev-parse", "HEAD"]);
};

export const tagged = (repository: Git, name: string) =>
    repository.run(["rev-parse", `${name}^{commit}`]);

export const monorepo = () => new Monorepo(join(root, "work"), defaults.rules);

/** Makes the rebased repository before each test and removes it after. */
export function useTags() {
    /**
     * Commits a, b (tagged v1, lightweight) and c (tagged v2, annotated),
     * pushed with the tags, then rebased: a amended, b reworded, c kept.
     */
    beforeEach(() => {
        ({ root, git, origin } = repository());

        const a = commit("a.txt", "a\n", "feat: a");
        commit("b.txt", "b\n", "feat: b");
        git.run(["tag", "v1"]);
        commit("c.txt", "c\n", "feat: c");
        git.run(["tag", "-a", "v2", "-m", "release 2\n\nnotes"], {
            env: { GIT_COMMITTER_DATE: "1700000500 +0000" },
        });
        git.run(["push", "-q", "origin", "main", "--tags"]);

        git.run(["checkout", "-q", "--detach", a]);
        git.run(["commit", "-q", "--amend", "-m", "feat: a, amended"]);
        git.run(["cherry-pick", "main~1"]);
        git.run(["commit", "-q", "--amend", "-m", "feat: b, reworded"]);
        git.run(["cherry-pick", "main"]);
        git.run(["checkout", "-q", "-B", "main"]);
    });
    afterEach(() => rmSync(root, { recursive: true, force: true }));
}
