import Commits, { bump } from "./commits.js";
import type Git from "./git.js";
import type { Level, Rules } from "./rules.js";
import Template from "./template.js";
import type Workspace from "./workspace.js";
import { manifest, type Versioned } from "./workspace.js";

export { bump };

/** A new version of a package, or a version in package.json to tag. */
export interface Release {
    name: string;
    root: string;
    from: string;
    to: string;
    /** undefined when the version in package.json has no tag yet, it is tagged as it is. */
    level: Level | undefined;
    tag: string;
    /** Subjects of the commits that changed the package since its last version. */
    commits: string[];
}

/** A change to make for a release: a package.json to write, or a git command to run. */
export type Step =
    | { type: "file"; file: string; text: string; version: string }
    | { type: "git"; args: string[] };

/** The index of the closing quote of a JSON string that opens at an index. */
function stringEnd(text: string, start: number): number {
    for (let index = start + 1; index < text.length; index++)
        if (text[index] === "\\") index++;
        else if (text[index] === '"') return index;
    return text.length;
}

/**
 * A package.json text with its top-level version set, keeping the rest of
 * it as it is written, nested `"version"` keys included.
 */
export function setVersion(text: string, version: string): string {
    let depth = 0;
    for (let index = 0; index < text.length; index++) {
        const char = text[index];
        if (char === '"') {
            const end = stringEnd(text, index);
            if (depth === 1 && text.slice(index, end + 1) === '"version"') {
                const [, colon = "", value = ""] =
                    /^(\s*:\s*)("(?:[^"\\]|\\.)*")/.exec(text.slice(end + 1)) ??
                    [];
                if (value) {
                    const start = end + 1 + colon.length;
                    return `${text.slice(0, start)}${JSON.stringify(version)}${text.slice(start + value.length)}`;
                }
            }
            index = end;
        } else if (char === "{" || char === "[") depth++;
        else if (char === "}" || char === "]") depth--;
    }
    throw new Error("The package.json has no version to set.");
}

/** Independent versions of the packages of a repository, from conventional commits. */
export default class Versions {
    readonly #git: Git;
    readonly #workspace: Workspace;
    readonly #rules: Rules;
    readonly #commits: Commits;
    readonly #message: Template;
    readonly #tag: Template;
    readonly #rootTag: Template;

    constructor(git: Git, workspace: Workspace, rules: Rules) {
        this.#git = git;
        this.#workspace = workspace;
        this.#rules = rules;
        this.#message = new Template(rules.message);
        this.#tag = new Template(rules.tag);
        this.#rootTag = new Template(rules.rootTag);
        this.#commits = new Commits(git, rules.bump, this.#message);
    }

    /**
     * The releases the commits since the last versions call for. Tags about to
     * be moved count from where they will be, given as tag names and commits.
     */
    plan(moved: ReadonlyMap<string, string> = new Map()): Release[] {
        const releases: Release[] = [];
        for (const pack of this.#workspace.versioned()) {
            const tag = this.#tagOf(pack, pack.version);
            const at = moved.get(tag) ?? this.#git.commit(`refs/tags/${tag}`);
            // a tag left on a commit a rebase replaced would count the
            // rebased commits again, up to and with the one it was on
            if (at !== undefined && !this.#git.contains("HEAD", at))
                throw new Error(
                    `The tag ${tag} is not in the history of HEAD, a rebase left it behind. Move it first, with monorepo tags --write.`,
                );
            // without a tag, the version counts from the commit that set it,
            // released already or not, like when monorepo is first used
            const base = at ?? this.#versionCommit(pack);
            const commits = base
                ? this.#commits.since(base, this.#workspace.paths(pack))
                : [];
            const level = this.#commits.level(commits);
            const release = {
                name: pack.name,
                root: pack.root,
                from: pack.version,
            };
            if (level) {
                const to = bump(pack.version, level);
                releases.push({
                    ...release,
                    to,
                    level,
                    tag: this.#tagOf(pack, to),
                    commits: commits.map((commit) => commit.subject),
                });
            } else if (at === undefined)
                // an untagged version is tagged as it is
                releases.push({
                    ...release,
                    to: pack.version,
                    level: undefined,
                    tag,
                    commits: [],
                });
        }
        return releases;
    }

    /**
     * The steps that write the new versions, each committed and tagged on its
     * own, and with push, that push the branch with the new tags, all or nothing.
     */
    steps(releases: Release[], { push = false } = {}): Step[] {
        for (const release of releases)
            if (this.#git.commit(`refs/tags/${release.tag}`))
                throw new Error(`The tag ${release.tag} exists already.`);
        const steps: Step[] = [];
        for (const release of releases) {
            const message = this.#message.fill(release.name, release.to);
            if (release.level) {
                const file = manifest(release.root);
                // only the version changes, the rest keeps its formatting
                steps.push(
                    {
                        type: "file",
                        file,
                        text: setVersion(
                            this.#workspace.read(file),
                            release.to,
                        ),
                        version: release.to,
                    },
                    { type: "git", args: ["add", "--", file] },
                    {
                        type: "git",
                        args: ["commit", "-q", "-m", message, "--", file],
                    },
                );
            }
            steps.push({
                type: "git",
                args: ["tag", "-a", release.tag, "-m", message],
            });
        }
        if (push && releases.length > 0) {
            const { remote, branch } = this.#rules;
            steps.push({
                type: "git",
                args: [
                    "push",
                    "-q",
                    "--atomic",
                    remote,
                    branch === "HEAD" ? "HEAD" : `HEAD:${branch}`,
                    ...releases.map((release) => `refs/tags/${release.tag}`),
                ],
            });
        }
        return steps;
    }

    /** Runs steps, writing the files and running git. */
    run(steps: Step[]): void {
        for (const step of steps)
            if (step.type === "file")
                this.#workspace.write(step.file, step.text);
            else this.#git.run(step.args);
    }

    /** The tag of a version of a package. */
    #tagOf(pack: Versioned, version: string): string {
        const template = pack.root === "." ? this.#rootTag : this.#tag;
        return template.fill(pack.name, version);
    }

    /** The last commit that changed the version in the package.json of a package. */
    #versionCommit(pack: Versioned): string | undefined {
        const hash = this.#git.run([
            "log",
            "-1",
            "--format=%H",
            "-G",
            '"version"[[:space:]]*:',
            "--",
            manifest(pack.root),
        ]);
        return hash === "" ? undefined : hash;
    }
}
