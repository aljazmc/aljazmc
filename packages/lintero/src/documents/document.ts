import type { Comment, Language, Node, Parsed } from "@aljazmc/syntax";
import type { Source } from "../analysis/context.js";
import type { Rule } from "../rules.js";

export type Handler = (node: Node) => void;

/** The handlers of the rules by node type, on entering and on leaving a node. */
export interface Handlers {
    enter: Map<string, Handler[]>;
    leave: Map<string, Handler[]>;
}

/** An error a parser recovered from, the rest of the file is linted. */
export interface Recovered {
    position: number;
    message: string;
}

/**
 * A parsed file of one language, as the rules see it: a program, empty for
 * other languages than JavaScript, with the comments, and the tree of its
 * own language.
 */
export interface Document {
    readonly language: Language;
    readonly parsed: Parsed;
    /** What the source of the rules has of this language, like the HTML tree. */
    readonly trees: Partial<Source>;
    /** Errors the parser recovered from. */
    readonly errors: Recovered[];
    /** Whether it is JavaScript or TypeScript, which has `super` checks and organized imports. */
    readonly script: boolean;
    /** Whether a rule runs on the document, by the languages it is for. */
    runs(rule: Rule): boolean;
    /**
     * Calls the handlers on the nodes, entering a node before its children
     * and leaving it after them. The parent of each JavaScript node goes into
     * `parents` first.
     */
    traverse(handlers: Handlers, parents: Map<Node, Node>): void;
}

/** An empty program, the one of documents in other languages than JavaScript. */
export function empty(text: string, comments: Comment[]): Parsed {
    return {
        program: {
            type: "Program",
            start: 0,
            end: text.length,
            body: [],
            directives: [],
        },
        comments,
    };
}

/** Block comments, of trees whose comments have a start, an end and a value. */
export function blocks(
    comments: { start: number; end: number; value: string }[],
): Comment[] {
    return comments.map(({ start, end, value }) => ({
        type: "Block" as const,
        value,
        start,
        end,
    }));
}

/** Calls the handlers of a key like `CssRule` or `CssRule:exit` on a node. */
export function handle(
    { enter, leave }: Handlers,
    key: string,
    node: unknown,
): void {
    for (const handler of (key.endsWith(":exit")
        ? leave.get(key.slice(0, -5))
        : enter.get(key)) ?? [])
        handler(node as Node);
}
