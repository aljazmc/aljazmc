import { parseHtml } from "../../../src/index.ts";
import { tree } from "./tree.ts";

test("text ends at a blank line, unless it has braces", () => {
    const root = parseHtml("<p>a  b\n\n c</p><p>{a\n\nb}</p>");
    expect(tree(root.children)).toEqual([
        { p: ["a  b", "c"] },
        { p: ["{a\n\nb}"] },
    ]);
});
