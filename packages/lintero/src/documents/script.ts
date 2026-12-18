import {
    type Language,
    type Node,
    type Parsed,
    parse,
    parseExpression,
    Walker,
} from "@aljazmc/syntax";
import type { Rule } from "../rules.js";
import type { Document, Handlers } from "./document.js";

/** A JavaScript, TypeScript or JSON file, or script. */
export default class ScriptDocument implements Document {
    readonly language: Language;
    readonly parsed: Parsed;
    readonly trees = {};
    readonly errors = [];
    readonly script: boolean;

    constructor(text: string, language: Language) {
        this.language = language;
        this.parsed = language.json
            ? parseExpression(text)
            : parse(text, language);
        this.script = !language.json;
    }

    runs(rule: Rule): boolean {
        if (this.language.json) return rule.languages.includes("json");
        return rule.languages.some(
            (name) =>
                name === "js" ||
                name === "jsx" ||
                (name === "ts" && this.language.typescript),
        );
    }

    traverse({ enter, leave }: Handlers, parents: Map<Node, Node>): void {
        const program = this.parsed.program;
        // every parent is known before rules run, also of nodes ahead
        const children = new Map<Node, Node[]>();
        for (const pending: Node[] = [program]; pending.length > 0; ) {
            const node = pending.pop() as Node;
            const list = Walker.children(node);
            children.set(node, list);
            for (const child of list) {
                parents.set(child, node);
                pending.push(child);
            }
        }

        // the handlers of every node, looked up once, entering a node before
        // its children and leaving it after them; in a loop, as a long chain
        // or sum is as deep as it is long
        const all = enter.get("*") ?? [];
        const pending: { node: Node; leaving: boolean }[] = [
            { node: program, leaving: false },
        ];
        while (pending.length > 0) {
            const { node, leaving } = pending.pop() as (typeof pending)[0];
            if (leaving) {
                for (const handler of leave.get(node.type) ?? []) handler(node);
                continue;
            }
            for (const handler of all) handler(node);
            for (const handler of enter.get(node.type) ?? []) handler(node);
            pending.push({ node, leaving: true });
            const list = children.get(node) ?? [];
            for (let index = list.length - 1; index >= 0; index--)
                pending.push({ node: list[index] as Node, leaving: false });
        }
    }
}
