import { type Markdown, parseMarkdown } from "../../../src/index.ts";

test("blocks know their lines, lists their markers and whether they are tight", () => {
    const root = parseMarkdown(
        "Title\n===\n\n1) a\n\n2) b\n- [x] done\n-   [ ] todo\n",
    );
    const [heading, ordered, bullets] = root.children as [
        Markdown.Heading,
        Markdown.List,
        Markdown.List,
    ];
    expect([heading.setext, heading.level, heading.underline]).toEqual([
        true,
        1,
        "===",
    ]);
    expect([ordered.line, ordered.endLine, ordered.tight]).toEqual([
        4,
        6,
        false,
    ]);
    expect(ordered.children.map((item) => item.number)).toEqual([1, 2]);
    expect(bullets.tight).toBe(true);
    expect(bullets.children.map((item) => [item.checked, item.spaces])).toEqual(
        [
            [true, 1],
            [false, 3],
        ],
    );
});
