import type { Html } from "../../../src/index.ts";

/** Elements by name with their children, texts by value, for short expectations. */
export const tree = (children: Html.Child[]): unknown[] =>
    children.map((child) =>
        child.type === "Element"
            ? { [child.name]: tree(child.children) }
            : child.type === "Text"
              ? child.value
              : child.type,
    );
