import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import Git from "../../src/git.ts";

/** A working repository with an empty bare one as origin, in a new temporary folder. */
export const repository = () => {
    // a committer for the commits and annotated tags
    Object.assign(process.env, {
        GIT_AUTHOR_NAME: "Author",
        GIT_AUTHOR_EMAIL: "author@example.com",
        GIT_COMMITTER_NAME: "Committer",
        GIT_COMMITTER_EMAIL: "committer@example.com",
        GIT_CONFIG_NOSYSTEM: "1",
    });
    const root = mkdtempSync(join(tmpdir(), "monorepo-"));
    new Git(root).run(["init", "-q", "--bare", "-b", "main", "origin.git"]);
    new Git(root).run(["init", "-q", "-b", "main", "work"]);
    const git = new Git(join(root, "work"));
    git.run(["remote", "add", "origin", join(root, "origin.git")]);
    return { root, git, origin: new Git(join(root, "origin.git")) };
};
