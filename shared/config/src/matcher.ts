/**
 * A regular expression of the kind globs translate into, matching a whole
 * text: characters, escaped or not, `.`, classes like `[^/]` or
 * `(?!/)[a-z]`, groups `(?:a|b)`, and `*` or `?` after any of them.
 *
 * A regular expression tries every way of matching a text, so with `k`
 * stars its time can grow like the length of the text to the power `k`.
 * With up to two that stays small, and nothing is faster than the
 * expression itself. With more, it is matched by an automaton of its
 * states instead, following every state the text can be in at once, a
 * character at a time: the time grows with the length of the text times
 * the states, however many stars there are.
 */

/** A state of the automaton: one that takes a character, or one that goes on to others. */
type State =
    | { takes: (char: string) => boolean; next: number }
    | { takes?: undefined; next: number[] };

/** Takes any character but a line terminator, like `.` does. */
const dot = (char: string) => !/[\n\r\u2028\u2029]/.test(char);

export default class Matcher {
    readonly #regex: RegExp | undefined;
    readonly #states: State[] = [];
    /** The state the text starts in, and the one it ends in when it matches. */
    readonly #start: number = 0;
    readonly #end: number = 0;
    /** For each state, the stamp of the character it was last reached at. */
    readonly #reached: Float64Array;
    #stamp = 0;

    /**
     * With the expression, without `^` and `$`: it matches the whole text.
     * Up to `regexStars` stars it is matched as a regular expression.
     */
    constructor(source: string, regexStars = 2) {
        const parser = new Parser(source, this.#states);
        const [start, ends] = parser.alternatives();
        if (parser.index < source.length)
            throw new Error(`Unexpected ${source[parser.index]} in ${source}`);
        this.#end = this.#states.push({ next: [] }) - 1;
        for (const end of ends) Matcher.#link(this.#states, end, this.#end);
        this.#start = start;
        this.#reached = new Float64Array(this.#states.length);
        if (parser.stars <= regexStars)
            this.#regex = new RegExp(`^(?:${source})$`);
    }

    test(text: string): boolean {
        if (this.#regex) return this.#regex.test(text);
        let at: number[] = [];
        let stamp = ++this.#stamp;
        this.#reach(this.#start, stamp, at);
        let index = 0;
        for (; index < text.length && at.length > 0; index++) {
            const char = text[index] as string;
            const next: number[] = [];
            stamp = ++this.#stamp;
            for (const position of at) {
                const state = this.#states[position] as State;
                if (state.takes?.(char))
                    this.#reach(state.next as number, stamp, next);
            }
            at = next;
        }
        // the whole text taken, and the end reached with its last character
        return index === text.length && this.#reached[this.#end] === stamp;
    }

    /** Adds a state and those it goes on to without a character, in a loop. */
    #reach(state: number, stamp: number, into: number[]): void {
        const pending = [state];
        while (pending.length > 0) {
            const position = pending.pop() as number;
            if (this.#reached[position] === stamp) continue;
            this.#reached[position] = stamp;
            const each = this.#states[position] as State;
            if (each.takes) into.push(position);
            else pending.push(...(each.next as number[]));
        }
    }

    /** Points a loose end, a state whose next is not known yet, to a state. */
    static #link(states: State[], end: number, to: number): void {
        const state = states[end] as State;
        if (state.takes) state.next = to;
        else (state.next as number[]).push(to);
    }
}

/** Builds the states of an expression, recursing only into its groups. */
class Parser {
    index = 0;
    stars = 0;
    readonly #source: string;
    readonly #states: State[];

    constructor(source: string, states: State[]) {
        this.#source = source;
        this.#states = states;
    }

    /** Alternatives up to a `)` or the end: their start, and their loose ends. */
    alternatives(): [number, number[]] {
        const fork = this.#add({ next: [] });
        const ends: number[] = [];
        for (;;) {
            const [start, sequenceEnds] = this.#sequence();
            Parser.#to(this.#states, fork, start);
            ends.push(...sequenceEnds);
            if (this.#source[this.index] !== "|") return [fork, ends];
            this.index++;
        }
    }

    /** Atoms, each with its `*` or `?`, up to a `|`, a `)` or the end. */
    #sequence(): [number, number[]] {
        const start = this.#add({ next: [] });
        let ends = [start];
        while (
            this.index < this.#source.length &&
            this.#source[this.index] !== "|" &&
            this.#source[this.index] !== ")"
        ) {
            let [atom, atomEnds] = this.#atom();
            const quantifier = this.#source[this.index];
            if (quantifier === "*" || quantifier === "?") {
                this.index++;
                // a fork into the atom or past it, back to the fork after a star
                const fork = this.#add({ next: [atom] });
                if (quantifier === "*") {
                    this.stars++;
                    for (const end of atomEnds) this.#link(end, fork);
                    atomEnds = [fork];
                } else atomEnds = [...atomEnds, fork];
                atom = fork;
            }
            for (const end of ends) this.#link(end, atom);
            ends = atomEnds;
        }
        return [start, ends];
    }

    /** A character, a class, `.` or a group: its start and its loose ends. */
    #atom(): [number, number[]] {
        const source = this.#source;
        if (source.startsWith("(?:", this.index)) {
            this.index += 3;
            const group = this.alternatives();
            if (source[this.index] !== ")")
                throw new Error(`A ( is not closed in ${source}`);
            this.index++;
            return group;
        }
        let takes: (char: string) => boolean;
        if (source.startsWith("(?!/)[", this.index)) {
            this.index += 5;
            const set = this.#class();
            takes = (char) => char !== "/" && set(char);
        } else if (source[this.index] === "[") takes = this.#class();
        else if (source[this.index] === ".") {
            this.index++;
            takes = dot;
        } else {
            if (source[this.index] === "\\") this.index++;
            const literal = source[this.index++];
            if (literal === undefined)
                throw new Error(`Nothing to escape at the end of ${source}`);
            takes = (char) => char === literal;
        }
        const state = this.#add({ takes, next: -1 });
        return [state, [state]];
    }

    /** A class like `[^/a-z]`, tested by a regular expression of one character. */
    #class(): (char: string) => boolean {
        const source = this.#source;
        const start = this.index;
        let end = start + 1;
        if (source[end] === "^") end++;
        while (end < source.length && source[end] !== "]")
            end += source[end] === "\\" ? 2 : 1;
        if (source[end] !== "]")
            throw new Error(`A [ is not closed in ${source}`);
        this.index = end + 1;
        const regex = new RegExp(`^${source.slice(start, end + 1)}$`);
        return (char) => regex.test(char);
    }

    #add(state: State): number {
        return this.#states.push(state) - 1;
    }

    #link(end: number, to: number): void {
        const state = this.#states[end] as State;
        if (state.takes) state.next = to;
        else (state.next as number[]).push(to);
    }

    static #to(states: State[], fork: number, to: number): void {
        ((states[fork] as State).next as number[]).push(to);
    }
}
