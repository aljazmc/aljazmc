import { parseMarkdown } from "../../../src/index.ts";
import { shape } from "./shape.ts";

test("a byte order mark and front matter are recognized", () => {
    const root = parseMarkdown("\uFEFF---\ntitle: a\n---\n# A\n", {
        frontmatter: true,
    });
    expect(root.bom).toBe(true);
    expect(root.frontmatter?.raw).toBe("---\ntitle: a\n---");
    expect(shape(root.children)).toEqual([{ Heading: ["Text"] }]);
    expect(shape(parseMarkdown("---\ntitle: a\n---\n").children)).toEqual([
        "ThematicBreak",
        { Heading: ["Text"] },
    ]);
});
