import Config from "@aljazmc/config";
import defaults from "./config.js";
import Git from "./git.js";
import type { Rules } from "./rules.js";
import Tags, { type Report } from "./tags.js";
import Versions, { type Release, type Step } from "./versions.js";
import Workspace from "./workspace.js";

export type { Move, Report } from "./tags.js";
export type { Release, Step } from "./versions.js";

/** Monorepo maintenance, run on the repository in a directory. */
export default class Monorepo {
    readonly #git: Git;
    readonly #rules: Rules;
    readonly #config: Config<Rules>;

    /** With the files to ignore when looking for packages, like `node_modules`. */
    constructor(directory: string, rules: Rules, ignore = defaults.ignore) {
        this.#git = new Git(directory);
        this.#rules = rules;
        this.#config = new Config({ ignore, rules }, directory);
    }

    /**
     * Finds the packages whose files changed since their last version, by
     * conventional commits: `feat` bumps the minor version, `fix`, `chore`
     * and `docs` the patch one, a breaking change the major one, by the bump
     * setting. Versions in package.json without a tag count from the commit
     * that set them, and are tagged as they are when nothing since calls for
     * a bump. With write, each version is committed and tagged on its own,
     * with push the branch and the tags are pushed. With dry run, nothing
     * changes, the steps are only returned. Tags the tags command moves, or
     * would move, count from their new commits.
     */
    version({
        write = false,
        push = false,
        dryRun = false,
        moved = new Map<string, string>() as ReadonlyMap<string, string>,
    } = {}): { releases: Release[]; steps: Step[] } {
        // the packages are read anew for each run
        const workspace = new Workspace(this.#config, this.#rules.packages);
        const versions = new Versions(this.#git, workspace, this.#rules);
        const releases = versions.plan(moved);
        const steps = write || push ? versions.steps(releases, { push }) : [];
        if (!dryRun) versions.run(steps);
        return { releases, steps };
    }

    /**
     * Finds tags, locally and on the remote, left on commits a rebase replaced.
     * With write, moves the local ones to the rebased commits, with push the
     * ones on the remote too.
     */
    tags(options: { write?: boolean; push?: boolean } = {}): Report {
        const { remote, branch } = this.#rules;
        return new Tags(this.#git, remote, branch).run(options);
    }
}
