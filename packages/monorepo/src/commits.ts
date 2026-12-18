import type Git from "./git.js";
import type { Level } from "./rules.js";
import type Template from "./template.js";

/** A commit, by its message. */
export interface Commit {
    subject: string;
    body: string;
}

const levels: Level[] = ["patch", "minor", "major"];

/** The conventional commits of a repository, and the bumps they call for. */
export default class Commits {
    readonly #git: Git;
    readonly #bump: Record<string, Level | false>;
    readonly #message: Template;

    /** With the bump of each type, and the message of the version commits. */
    constructor(
        git: Git,
        bump: Record<string, Level | false>,
        message: Template,
    ) {
        this.#git = git;
        this.#bump = bump;
        this.#message = message;
    }

    /** Commits since a commit that change some paths, without the version commits themselves. */
    since(base: string, paths: string[]): Commit[] {
        return this.#git
            .records([
                "log",
                "--format=%s%x00%b%x01",
                `${base}..HEAD`,
                "--",
                ...paths,
            ])
            .map(([subject = "", body = ""]) => ({ subject, body }))
            .filter(({ subject }) => !this.#message.matches(subject));
    }

    /** The highest level the conventional commits call for. */
    level(commits: Commit[]): Level | undefined {
        let highest = -1;
        for (const { subject, body } of commits) {
            const match = /^(\w+)(?:\([^)]*\))?(!)?:/.exec(subject);
            if (!match) continue;
            const breaking =
                match[2] === "!" || /^BREAKING[ -]CHANGE:/m.test(body);
            const level = breaking ? "major" : this.#bump[match[1] ?? ""];
            if (level) highest = Math.max(highest, levels.indexOf(level));
        }
        return highest < 0 ? undefined : levels[highest];
    }
}

/** Bumps a version, before 1.0.0 breaking changes bump the minor version. */
export function bump(version: string, level: Level): string {
    const [major = 0, minor = 0, patch = 0] = version
        .replace(/[-+].*$/, "")
        .split(".")
        .map(Number);
    if (level === "major" && major > 0) return `${major + 1}.0.0`;
    if (level === "patch") return `${major}.${minor}.${patch + 1}`;
    return `${major}.${minor + 1}.0`;
}
