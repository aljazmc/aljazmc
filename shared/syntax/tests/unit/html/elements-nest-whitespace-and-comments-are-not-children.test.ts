import { isHtml, parseHtml } from "../../../src/index.ts";
import { tree } from "./tree.ts";

test("elements nest, whitespace and comments are not children", () => {
    const root = parseHtml(
        "<!-- a --><div>\n  <p>Some <b>bold</b> text</p>\n  <br><img src=x />\n</div>\n",
    );
    expect(tree(root.children)).toEqual([
        {
            div: [
                { p: ["Some", { b: ["bold"] }, "text"] },
                { br: [] },
                { img: [] },
            ],
        },
    ]);
    expect(root.comments.map((comment) => comment.value)).toEqual([
        "<!-- a -->",
    ]);
    expect(isHtml("a.html")).toBe(true);
    expect(isHtml("a.HTM")).toBe(true);
    expect(isHtml("a.xhtml")).toBe(false);
});
