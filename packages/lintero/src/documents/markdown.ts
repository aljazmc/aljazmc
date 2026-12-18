import {
    type Comment,
    type Language,
    type Markdown,
    type Node,
    type Parsed,
    parseMarkdown,
} from "@aljazmc/syntax";
import type { Source } from "../analysis/context.js";
import type { Rule } from "../rules.js";
import {
    type Document,
    empty,
    type Handler,
    type Handlers,
} from "./document.js";

/** A Markdown file, its HTML comments can be suppression comments. */
export default class MarkdownDocument implements Document {
    readonly language: Language;
    readonly parsed: Parsed;
    readonly trees: Partial<Source>;
    readonly errors = [];
    readonly script = false;
    readonly #root: Markdown.Root;

    constructor(text: string, language: Language) {
        this.language = language;
        this.#root = parseMarkdown(text);
        this.parsed = empty(text, MarkdownDocument.#comments(this.#root, text));
        this.trees = { markdown: this.#root };
    }

    runs(rule: Rule): boolean {
        return rule.languages.includes("md");
    }

    traverse({ enter, leave }: Handlers): void {
        const visit = (node: Markdown.Node) => {
            const handle = (handlers: Handler[] | undefined) => {
                for (const handler of handlers ?? [])
                    handler(node as unknown as Node);
            };
            handle(enter.get(node.type));
            for (const child of MarkdownDocument.#children(node)) visit(child);
            handle(leave.get(node.type));
        };
        visit(this.#root);
    }

    static #children(node: Markdown.Node): Markdown.Node[] {
        if (node.type === "Table") return node.rows;
        if (node.type === "TableRow") return node.cells;
        return "children" in node ? node.children : [];
    }

    /** The HTML comments of the file, where they are in it. */
    static #comments(root: Markdown.Root, text: string): Comment[] {
        const comments: Comment[] = [];
        const starts = [0];
        for (const match of text.matchAll(/\r\n|\r|\n/g))
            starts.push(match.index + match[0].length);
        const add = (start: number, value: string) => {
            if (value.startsWith("<!--") && value.endsWith("-->"))
                comments.push({
                    type: "Block",
                    value,
                    start,
                    end: start + value.length,
                });
        };
        const inlines = (
            nodes: Markdown.Inline[],
            block: Markdown.Paragraph | Markdown.Heading,
        ) => {
            for (const node of nodes) {
                if ("children" in node) inlines(node.children, block);
                if (node.type !== "Html") continue;
                // inline offsets are into the text of the block, without the prefixes of its lines
                const before = block.text.slice(0, node.start).split("\n");
                const index = before.length - 1;
                const column = before.at(-1)?.length ?? 0;
                if (block.type === "Paragraph")
                    add(
                        (starts[block.line - 1 + index] ?? 0) +
                            (block.prefixes[index]?.length ?? 0) +
                            column,
                        node.raw,
                    );
                else if (!block.setext)
                    add(
                        block.start +
                            (/^#+[ \t]*/.exec(text.slice(block.start))?.[0]
                                .length ?? 0) +
                            column,
                        node.raw,
                    );
            }
        };
        const blocks = (nodes: Markdown.Block[]) => {
            for (const node of nodes)
                if (node.type === "HtmlBlock") {
                    const raw = text.slice(node.start, node.end);
                    const offset = raw.indexOf("<!--");
                    if (offset >= 0)
                        add(node.start + offset, raw.slice(offset).trimEnd());
                } else if (node.type === "Paragraph" || node.type === "Heading")
                    inlines(node.children, node);
                else if (node.type === "BlockQuote") blocks(node.children);
                else if (node.type === "List")
                    for (const item of node.children) blocks(item.children);
        };
        blocks(root.children);
        return comments;
    }
}
