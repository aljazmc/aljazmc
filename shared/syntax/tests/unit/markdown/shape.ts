import type { Markdown } from "../../../src/index.ts";

/** The types of nodes, nested like the tree, for short expectations. */
export const shape = (nodes: Markdown.Node[]): unknown[] =>
    nodes.map((node) => {
        const children =
            node.type === "Table"
                ? node.rows
                : "children" in node
                  ? (node.children as Markdown.Node[])
                  : [];
        return children.length > 0
            ? { [node.type]: shape(children) }
            : node.type;
    });
