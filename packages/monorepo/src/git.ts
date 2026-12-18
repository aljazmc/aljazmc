import { execFileSync } from "node:child_process";

/** Who made a tag or a commit, and when. */
export interface Signature {
    name: string;
    email: string;
    date: string;
}

/** A tag and the commit it points to, with its message when annotated. */
export interface Tag {
    name: string;
    commit: string;
    annotation?: { message: string; tagger: Signature; signed: boolean };
}

/** Runs git in a repository, the only way the other classes reach it. */
export default class Git {
    readonly #directory: string;

    constructor(directory: string) {
        this.#directory = directory;
    }

    /** The output of a git command, it throws when git fails. */
    run(
        args: string[],
        options: { input?: string; env?: Record<string, string> } = {},
    ): string {
        return execFileSync("git", args, {
            cwd: this.#directory,
            encoding: "utf8",
            input: options.input ?? "",
            env: { ...process.env, ...options.env },
            maxBuffer: 1 << 30,
            stdio: ["pipe", "pipe", "pipe"],
        }).trimEnd();
    }

    /**
     * The fields of the records a command prints, records ending with `\x01`
     * and fields separated by `\x00`.
     */
    records(args: string[]): string[][] {
        return this.run(args)
            .split("\x01")
            .map((record) => record.replace(/^\n/, ""))
            .filter((record) => record !== "")
            .map((record) => record.split("\x00"));
    }

    /** The full hash of a commit, undefined when it does not exist here. */
    commit(revision: string): string | undefined {
        try {
            return this.run([
                "rev-parse",
                "--verify",
                "--quiet",
                `${revision}^{commit}`,
            ]);
        } catch {
            return undefined;
        }
    }

    /** Every commit in the history of a revision. */
    history(revision: string): Set<string> {
        return new Set(
            this.run(["rev-list", revision]).split("\n").filter(Boolean),
        );
    }

    /** Whether a commit is in the history of a revision. */
    contains(revision: string, commit: string): boolean {
        try {
            this.run(["merge-base", "--is-ancestor", commit, revision]);
            return true;
        } catch {
            return false;
        }
    }

    /** The local tags, annotated ones with their message and tagger. */
    tags(): Tag[] {
        const fields = [
            "%(refname:strip=2)",
            "%(objecttype)",
            "%(objectname)",
            "%(*objectname)",
            "%(taggername)",
            "%(taggeremail:trim)",
            "%(taggerdate:iso-strict)",
            "%(contents)",
            "%(contents:signature)",
        ];
        return this.records([
            "for-each-ref",
            "refs/tags",
            `--format=${fields.join("%00")}%01`,
        ]).map(
            ([
                name = "",
                type,
                object = "",
                peeled = "",
                tagger = "",
                email = "",
                date = "",
                contents = "",
                signature = "",
            ]) =>
                type === "tag"
                    ? {
                          name,
                          commit: peeled,
                          annotation: {
                              message: contents.slice(
                                  0,
                                  contents.length - signature.length,
                              ),
                              tagger: { name: tagger, email, date },
                              signed: signature !== "",
                          },
                      }
                    : { name, commit: object },
        );
    }

    /**
     * The tags of a remote and the commits they point to. A repository
     * without any remote has none, a remote name it lacks is an error.
     */
    remoteTags(remote: string): Map<string, string> {
        const tags = new Map<string, string>();
        // URLs and paths are remotes too, names must be configured
        if (!/[:/\\]/.test(remote)) {
            const remotes = this.run(["remote"]).split("\n").filter(Boolean);
            if (remotes.length === 0) return tags;
            if (!remotes.includes(remote))
                throw new Error(
                    `There is no remote ${remote}, the remotes are ${remotes.join(", ")}.`,
                );
        }
        const output = this.run(["ls-remote", "--tags", remote]);
        for (const line of output.split("\n")) {
            const match = /^([0-9a-f]+)\trefs\/tags\/(.+?)(\^\{\})?$/.exec(
                line,
            );
            if (!match) continue;
            const [, hash = "", name = "", peeled] = match;
            // annotated tags are listed twice, the peeled line names the commit
            if (peeled || !tags.has(name)) tags.set(name, hash);
        }
        return tags;
    }
}
