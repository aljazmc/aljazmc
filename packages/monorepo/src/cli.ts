import Config from "@aljazmc/config";
import { parse } from "./arguments.js";
import defaults from "./config.js";
import Monorepo from "./monorepo.js";
import type { Rules } from "./rules.js";

const usage = `Usage: monorepo [<command>] [--write] [--push] [--dry-run] [--remote <name>] [--branch <name>]
       monorepo --config [js]

Without a command, monorepo runs tags, then version: tags left on commits a
rebase replaced are moved first, so versions count only the new commits.

Commands:
  version   bumps the versions of the packages that changed since their last
            version, by conventional commits, then commits and tags each one
  tags      finds tags, locally and on the remote, left on commits that a
            rebase replaced, and the rebased commits they belong to

  --write    version: commit and tag the new versions
             tags: move the local tags to the rebased commits
  --push     also push the branch and the new tags, or force push moved tags
  --dry-run  print what --write and --push would do, without changing
             files, making commits or pushing
  --remote   the remote to push to, origin by default
  --branch   the branch tags must be in, or to push to, HEAD by default
  --config   write the default monorepo.config.ts, or with js .js, and exit`;

interface Options {
    write: boolean;
    push: boolean;
    dryRun: boolean;
}

/** Where the command line prints, the console by default. */
export interface Output {
    log(message: string): void;
    error(message: unknown): void;
}

/** An argument as typed in a shell, quoted when needed. */
const quote = (arg: string) =>
    /^[\w@%+=:,./-]+$/.test(arg) ? arg : `'${arg.replaceAll("'", "'\\''")}'`;

/** The first 7 characters of a commit hash. */
const short = (hash: string | undefined) => hash?.slice(0, 7) ?? "?";

/** The monorepo command line, run in a directory, printing to an output. */
export default class Cli {
    readonly #output: Output;
    readonly #directory: string;

    constructor(output: Output = console, directory = process.cwd()) {
        this.#output = output;
        this.#directory = directory;
    }

    /** Runs a command line, after the program name, and returns its exit code. */
    async run(argv: string[]): Promise<number> {
        try {
            const { command, help, wrong, rules, ...options } = parse(argv);
            if (help) {
                this.#output.log(usage);
                return wrong ? 1 : 0;
            }
            const config = await Config.load(
                "monorepo",
                defaults,
                this.#directory,
            );
            const merged: Rules = { ...config.rules, ...rules };
            // like the other settings, the ignore of the config file replaces the default
            const monorepo = new Monorepo(
                config.root,
                merged,
                config.custom.ignore ?? defaults.ignore,
            );
            let code = 0;
            // versions count from where the tags belong, moved or not yet
            let moved: ReadonlyMap<string, string> | undefined;
            if (command !== "version") {
                const result = this.#tags(monorepo, merged, options);
                moved = result.moved;
                code = result.code;
            }
            if (command !== "tags") this.#version(monorepo, options, moved);
            return code;
        } catch (error) {
            this.#output.error(error instanceof Error ? error.message : error);
            return 1;
        }
    }

    /**
     * Runs the tags command, printing the moves. Returns where the tags
     * belong, and 1 when some tag is left off the branch.
     */
    #tags(
        monorepo: Monorepo,
        rules: Rules,
        options: Options,
    ): { moved: ReadonlyMap<string, string>; code: number } {
        const { write, push, dryRun } = options;
        // a dry run reports the moves without making them
        const { moves, unsigned, moved } = monorepo.tags(
            dryRun ? {} : { write, push },
        );
        const changed = (write || push) && !dryRun;
        const would = dryRun && (write || push);
        let code = 0;

        for (const move of moves) {
            if (!move.to) {
                code = 1;
                this.#output.log(
                    move.known
                        ? `unresolved: ${move.name} ${short(move.from)} has no rebased commit in ${rules.branch}`
                        : `unresolved: ${move.name} ${short(move.from)} is only on ${rules.remote}, fetch it first`,
                );
                continue;
            }
            const places = [
                ...(move.local ? ["local"] : []),
                ...(move.remote ? [rules.remote] : []),
            ];
            const done =
                (!move.local || changed) && (!move.remote || (push && !dryRun));
            // what the options would move without the dry run
            const planned =
                would &&
                (!move.local || write || push) &&
                (!move.remote || push);
            if (!done) code = 1;
            this.#output.log(
                `${done ? "moved" : planned ? "would move" : "mangled"}: ${move.name} ${short(move.from)} -> ${short(move.to)} (${places.join(", ")})`,
            );
        }
        for (const name of unsigned)
            this.#output.log(
                `warning: ${name} was signed, it is moved without its signature`,
            );
        if (moves.length === 0)
            this.#output.log("All tags are in the history of the branch.");
        else if (!changed && !would)
            this.#output.log(
                "Run with --write to move local tags, and --push to update the remote.",
            );
        return { moved, code };
    }

    /**
     * Runs the version command, printing the releases, and with dry run the
     * steps. Tags the tags command moved, or would move, count from their new
     * commits.
     */
    #version(
        monorepo: Monorepo,
        options: Options,
        moved: ReadonlyMap<string, string> | undefined,
    ): void {
        // a dry run shows what --write would do, and --push with it
        const write = options.write || options.push || options.dryRun;
        const { releases, steps } = monorepo.version({
            ...options,
            write,
            ...(moved ? { moved } : {}),
        });
        const done = write && !options.dryRun;
        const would = options.dryRun ? "would " : "";
        for (const release of releases)
            this.#output.log(
                release.level
                    ? `${would}${done ? "released" : "release"}: ${release.name} ${release.from} -> ${release.to} (${release.level}, ${release.tag})`
                    : `${would}${done ? "tagged" : "tag"}: ${release.name} ${release.to} (${release.tag})`,
            );
        if (options.dryRun)
            for (const step of steps)
                this.#output.log(
                    step.type === "file"
                        ? `would write: ${step.file} ("version": "${step.version}")`
                        : `would run: git ${step.args.map(quote).join(" ")}`,
                );
        if (releases.length === 0)
            this.#output.log("No package changed since its last version.");
        else if (!write)
            this.#output.log(
                "Run with --write to commit and tag the versions, and --push to push them.",
            );
    }
}
