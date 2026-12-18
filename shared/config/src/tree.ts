import {
    type Dirent,
    readdirSync,
    readFileSync,
    realpathSync,
    statSync,
} from "node:fs";
import { join } from "node:path";

/** A text file found by a tool, with its path relative to the root. */
export interface Source {
    file: string;
    path: string;
    text: string;
}

/** Paths that are left out, like `node_modules`. */
export interface Ignore {
    matches(path: string, directory?: boolean): boolean;
}

/**
 * The files under a root that are not ignored, relative to it. What is left
 * out because it cannot be read is reported to `warn`.
 */
export default class Tree {
    readonly #root: string;
    readonly #ignore: Ignore;
    readonly #warn: (message: string) => void;

    constructor(root: string, ignore: Ignore, warn: (message: string) => void) {
        this.#root = root;
        this.#ignore = ignore;
        this.#warn = warn;
    }

    /**
     * The files in a folder, relative to the root. Symlinks are followed, a
     * folder by every path to it, but not into a folder it is in, which would
     * never end; broken symlinks and unreadable folders are reported and left
     * out, like pipes and other special files.
     */
    *files(directory = ""): Generator<string> {
        yield* this.#walk(directory, new Set());
    }

    /**
     * Text files that accepts takes. Binaries, with a NUL byte, are skipped;
     * files that are not UTF-8 are reported and skipped, as writing them back
     * as UTF-8 would change their text.
     */
    *sources(accepts: (file: string) => boolean): Generator<Source> {
        const utf8 = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
        for (const file of this.files()) {
            if (!accepts(file)) continue;

            const path = join(this.#root, file);
            let bytes: Buffer;
            try {
                bytes = readFileSync(path);
            } catch (error) {
                this.#warn(
                    `${file}: the file cannot be read (${Tree.#reason(error)}), left out.`,
                );
                continue;
            }
            if (bytes.includes(0)) continue;
            let text: string;
            try {
                text = utf8.decode(bytes);
            } catch {
                this.#warn(`${file}: not UTF-8, left out.`);
                continue;
            }
            yield { file, path, text };
        }
    }

    *#walk(directory: string, ancestors: Set<string>): Generator<string> {
        const absolute = join(this.#root, directory);
        let entries: Dirent[];
        let real: string;
        try {
            real = realpathSync(absolute);
            // a symlink to a folder this one is in loops
            if (ancestors.has(real)) return;
            entries = readdirSync(absolute, { withFileTypes: true });
        } catch (error) {
            this.#warn(
                `${directory || "."}: the folder cannot be read (${Tree.#reason(error)}), left out.`,
            );
            return;
        }

        ancestors.add(real);
        for (const entry of entries) {
            const path = directory ? `${directory}/${entry.name}` : entry.name;
            let kind = Tree.#kind(entry);
            if (entry.isSymbolicLink())
                try {
                    kind = Tree.#kind(statSync(join(this.#root, path)));
                } catch (error) {
                    if (!this.#ignore.matches(path))
                        this.#warn(
                            `${path}: a broken symlink (${Tree.#reason(error)}), left out.`,
                        );
                    continue;
                }

            if (this.#ignore.matches(path, kind === "directory")) continue;

            if (kind === "directory") yield* this.#walk(path, ancestors);
            else if (kind === "file") yield path;
        }
        ancestors.delete(real);
    }

    /** What a folder entry, or the target of a symlink, is. */
    static #kind(entry: {
        isDirectory(): boolean;
        isFile(): boolean;
    }): "directory" | "file" | "other" {
        if (entry.isDirectory()) return "directory";
        return entry.isFile() ? "file" : "other";
    }

    /** Why a file system call failed, in words. */
    static #reason(error: unknown): string {
        const code = (error as { code?: string } | null)?.code;
        switch (code) {
            case "ENOENT":
                return "its target does not exist";
            case "EACCES":
            case "EPERM":
                return "no permission";
            case "ELOOP":
                return "a loop of symlinks";
            default:
                return error instanceof Error ? error.message : String(error);
        }
    }
}
