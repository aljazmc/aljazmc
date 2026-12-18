import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { Pattern } from "@aljazmc/config";

/** A package of the repository, from its package.json. */
export interface Package {
    name: string;
    /** undefined without a version field, such packages are not versioned. */
    version: string | undefined;
    /** Its folder relative to the root, `.` for the root. */
    root: string;
    /** Names of other packages of the repository it depends on, through `workspace:`. */
    workspaces: string[];
}

/** A package that has a version, the ones that are versioned. */
export type Versioned = Package & { version: string };

/** The files of a repository, as `@aljazmc/config` lists them. */
export interface Files {
    readonly root: string;
    files(): Iterable<string>;
}

/** A package.json that is not valid JSON. */
interface Broken {
    file: string;
    root: string;
    error: string;
}

const fields = [
    "dependencies",
    "devDependencies",
    "peerDependencies",
    "optionalDependencies",
];

/** The folder a `packages` setting names, `""` for the root. */
const folder = (root: string) => root.replace(/^\.\/?|\/$/g, "");

/** The package.json of a package folder. */
export const manifest = (root: string) =>
    root === "." ? "package.json" : `${root}/package.json`;

/**
 * The packages of a repository: every package.json that is not ignored,
 * read once. Ones that are not valid JSON, like test fixtures, are left
 * out, an error only when they would be versioned.
 */
export default class Workspace {
    readonly #files: Files;
    readonly #roots: string[];
    #read?: { packages: Package[]; broken: Broken[] };

    /** With the roots of the packages versioned on their own, like `packages/*`. */
    constructor(files: Files, roots: string[]) {
        this.#files = files;
        this.#roots = roots;
    }

    /** Every package of the repository. */
    get packages(): Package[] {
        return this.#scan().packages;
    }

    /**
     * The packages the roots version, the shallowest matches of each root,
     * that have a version.
     */
    versioned(): Versioned[] {
        const { packages, broken } = this.#scan();
        const patterns = this.#roots
            .filter((root) => folder(root) !== "")
            .map((root) => new Pattern(root, "packages"));
        const matched = (root: string) =>
            root !== "." && patterns.some((pattern) => pattern.matches(root));
        const all = [...packages, ...broken].map((each) => each.root);
        const selected = (root: string) =>
            (root === "."
                ? this.#roots.some((each) => folder(each) === "")
                : matched(root)) &&
            // packages/a/sub is part of packages/a
            !all.some(
                (other) =>
                    other !== root &&
                    other !== "." &&
                    root.startsWith(`${other}/`) &&
                    matched(other),
            );
        for (const each of broken)
            if (selected(each.root))
                throw new Error(`${each.file}: ${each.error}`);
        return packages.filter(
            (pack): pack is Versioned =>
                pack.version !== undefined && selected(pack.root),
        );
    }

    /**
     * Paths whose changes concern a package: its folder and the folders of the
     * packages it depends on through `workspace:`, like bundled shared code.
     * The root package has everything outside of the other packages.
     */
    paths(pack: Package): string[] {
        const { packages } = this.#scan();
        if (pack.root === ".")
            return [
                ".",
                ...packages
                    .filter((other) => other.root !== ".")
                    .map((other) => `:(exclude)${other.root}`),
            ];
        const byName = new Map(packages.map((each) => [each.name, each]));
        const roots = new Set<string>();
        const visit = (current: Package) => {
            if (roots.has(current.root)) return;
            roots.add(current.root);
            for (const name of current.workspaces) {
                const dependency = byName.get(name);
                if (dependency && dependency.root !== ".") visit(dependency);
            }
        };
        visit(pack);
        return [...roots];
    }

    /** The text of a file of the repository. */
    read(file: string): string {
        return readFileSync(join(this.#files.root, file), "utf8");
    }

    /** Writes a file of the repository. */
    write(file: string, text: string): void {
        writeFileSync(join(this.#files.root, file), text);
    }

    #scan(): { packages: Package[]; broken: Broken[] } {
        if (this.#read) return this.#read;
        const read = { packages: [] as Package[], broken: [] as Broken[] };
        for (const file of this.#files.files()) {
            if (file !== "package.json" && !file.endsWith("/package.json"))
                continue;
            const root = dirname(file);
            let json: Record<string, unknown> | null;
            try {
                json = JSON.parse(this.read(file));
            } catch (error) {
                read.broken.push({
                    file,
                    root,
                    error:
                        error instanceof Error ? error.message : String(error),
                });
                continue;
            }
            if (typeof json?.name !== "string") continue;
            const dependencies: Record<string, unknown> = Object.assign(
                {},
                ...fields.map((field) => json?.[field] ?? {}),
            );
            read.packages.push({
                name: json.name,
                version:
                    typeof json.version === "string" ? json.version : undefined,
                root,
                workspaces: Object.entries(dependencies)
                    .filter(([, range]) =>
                        String(range).startsWith("workspace:"),
                    )
                    .map(([name]) => name),
            });
        }
        this.#read = read;
        return read;
    }
}
