/**
 * A glob of paths relative to the root, like `.gitignore`'s: one without a
 * `/` matches a file or folder of that name anywhere, one with a `/` a path
 * from the root, also when it starts with `/` or `./`, and one that ends
 * with `/` only folders. A folder that matches also matches its contents.
 */
/** What a step of a glob takes: one character, any but `/`, or any. */
const Takes = { Char: 0, InName: 1, Any: 2 } as const;

/**
 * A step of a glob: which character it takes, whether it takes more of
 * them, and how many steps on it may skip to without taking any.
 */
interface Step {
    takes: (typeof Takes)[keyof typeof Takes];
    char: number;
    repeats: boolean;
    skips: number[];
}

const slash = "/".charCodeAt(0);
const take = (char: string): Step => ({
    takes: Takes.Char,
    char: char.charCodeAt(0),
    repeats: false,
    skips: [],
});

/** The steps of `**` before a `/`, of `**`, of `*` and of `?`. */
const wildcards: Record<string, Step[]> = {
    // folders or nothing, skipping the / with them
    "**/": [
        { takes: Takes.Any, char: 0, repeats: true, skips: [1, 2] },
        take("/"),
    ],
    "**": [{ takes: Takes.Any, char: 0, repeats: true, skips: [1] }],
    "*": [{ takes: Takes.InName, char: 0, repeats: true, skips: [1] }],
    "?": [{ takes: Takes.InName, char: 0, repeats: false, skips: [] }],
};

/**
 * A regular expression tries every way of taking a text, so with `k`
 * wildcards that take any number of characters its time can grow like the
 * length of the text to the power `k`. With up to two that stays small, and
 * nothing is faster.
 */
const regexWildcards = 2;

/**
 * The steps of one alternative of a glob, matching a whole text: as a
 * regular expression with few wildcards, else every step the text can be
 * at is followed at once, a character at a time, so the time grows with
 * the length of the text times the steps.
 */
class Steps {
    readonly #steps: Step[];
    readonly #regex: RegExp | undefined;
    /** The steps each step reaches without taking a character, itself too. */
    readonly #reaches: Int32Array[];
    /** The steps the text is at, and those it gets to with the next character. */
    #at: Int32Array;
    #next: Int32Array;
    /** For each step, the stamp of the character it was last reached at, to reach it once. */
    readonly #reached: Float64Array;
    #stamp = 0;

    constructor(steps: Step[]) {
        this.#steps = steps;
        this.#regex =
            steps.filter((step) => step.repeats).length <= regexWildcards
                ? Steps.#toRegex(steps)
                : undefined;
        this.#reaches = steps.map((_, index) => {
            const reached = new Set<number>();
            const reach = (at: number) => {
                if (reached.has(at)) return;
                reached.add(at);
                for (const skip of steps[at]?.skips ?? []) reach(at + skip);
            };
            reach(index);
            return Int32Array.from(reached);
        });
        this.#reaches.push(Int32Array.of(steps.length));
        this.#at = new Int32Array(steps.length + 1);
        this.#next = new Int32Array(steps.length + 1);
        this.#reached = new Float64Array(steps.length + 1);
    }

    matches(text: string): boolean {
        if (this.#regex) return this.#regex.test(text);
        const steps = this.#steps;
        const reaches = this.#reaches;
        const reached = this.#reached;
        let at = this.#at;
        let next = this.#next;
        // a stamp of its own for each character, of every text
        let stamp = ++this.#stamp;
        let count = 0;
        const start = reaches[0] as Int32Array;
        for (let i = 0; i < start.length; i++) {
            reached[start[i] as number] = stamp;
            at[count++] = start[i] as number;
        }

        for (let index = 0; index < text.length && count > 0; index++) {
            const char = text.charCodeAt(index);
            stamp = ++this.#stamp;
            let found = 0;
            for (let i = 0; i < count; i++) {
                const position = at[i] as number;
                const step = steps[position];
                if (
                    step === undefined ||
                    (step.takes === Takes.Char && step.char !== char) ||
                    (step.takes === Takes.InName && char === slash)
                )
                    continue;
                const targets = reaches[
                    step.repeats ? position : position + 1
                ] as Int32Array;
                for (let j = 0; j < targets.length; j++) {
                    const target = targets[j] as number;
                    if (reached[target] !== stamp) {
                        reached[target] = stamp;
                        next[found++] = target;
                    }
                }
            }
            [at, next] = [next, at];
            count = found;
        }

        // the last step, reached with the last character
        return count > 0 && reached[steps.length] === stamp;
    }

    static #toRegex(steps: Step[]): RegExp {
        let regex = "";
        for (let index = 0; index < steps.length; index++) {
            const step = steps[index] as Step;
            if (step.takes === Takes.Char)
                regex += String.fromCharCode(step.char).replace(
                    /[.*+?^${}()|[\]\\/]/g,
                    "\\$&",
                );
            else if (step.takes === Takes.InName)
                regex += step.repeats ? "[^/]*" : "[^/]";
            else if (step.skips.length > 1) {
                // folders or nothing, with the / after them
                regex += "(?:[\\s\\S]*/)?";
                index++;
            } else regex += "[\\s\\S]*";
        }
        return new RegExp(`^${regex}$`);
    }
}

export default class Pattern {
    readonly #anchored: boolean;
    readonly #directories: boolean;
    /** The steps of each alternative of the braces. */
    readonly #alternatives: Steps[];

    /** With the name of the setting the glob comes from, for its errors. */
    constructor(source: string, setting = "glob") {
        this.#directories = /[^/]\/+$/.test(source);
        const glob = source.replace(/^\.?\/+|\/+$/g, "");
        this.#anchored = glob.includes("/") || /^\.?\//.test(source);
        this.#alternatives = Pattern.#compile(glob, source, setting).map(
            (steps) => new Steps(steps),
        );
    }

    /**
     * Whether a path, or a folder it is in, matches. Whether the path itself
     * is a folder matters to globs ending with `/`.
     */
    matches(path: string, directory = false): boolean {
        const segments = path.split("/");

        return segments.some((segment, index) => {
            // the folders a path is in are folders, the path only when told
            if (
                this.#directories &&
                index === segments.length - 1 &&
                !directory
            )
                return false;
            const text = this.#anchored
                ? segments.slice(0, index + 1).join("/")
                : segment;
            return this.#alternatives.some((steps) => steps.matches(text));
        });
    }

    /**
     * Translates `**`, `*`, `?` and `{a,b}` alternatives into steps, one list
     * for each alternative, other characters match themselves.
     */
    static #compile(glob: string, source: string, setting: string): Step[][] {
        const tokens = [...glob.matchAll(/\*\*\/|\*\*|[\s\S]/g)].map(
            ([token]) => token,
        );
        let index = 0;
        let depth = 0;

        /** The alternatives up to the end, or to the `,` or `}` of the braces it is in. */
        const sequence = (): Step[][] => {
            let alternatives: Step[][] = [[]];
            while (index < tokens.length) {
                const token = tokens[index] as string;
                if (depth > 0 && (token === "," || token === "}")) break;
                index++;
                if (token !== "{") {
                    const steps = wildcards[token] ?? [take(token)];
                    alternatives = alternatives.map((a) => [...a, ...steps]);
                    continue;
                }
                depth++;
                const options: Step[][] = [];
                for (;;) {
                    options.push(...sequence());
                    if (index >= tokens.length)
                        throw new Error(
                            `Invalid ${setting} ${JSON.stringify(source)}: a { is not closed by a }.`,
                        );
                    if (tokens[index++] === "}") break;
                }
                depth--;
                alternatives = alternatives.flatMap((a) =>
                    options.map((option) => [...a, ...option]),
                );
            }
            return alternatives;
        };

        return sequence();
    }
}
