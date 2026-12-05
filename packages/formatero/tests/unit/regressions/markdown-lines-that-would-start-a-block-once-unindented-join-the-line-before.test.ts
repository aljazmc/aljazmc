import { stable } from "./stable.ts";

test("Markdown lines that would start a block once unindented join the line before", () => {
    for (const proseWrap of ["preserve", "always"]) {
        const markdown = { markdown: { proseWrap } };
        const md = (source: string) => stable(source, "a.md", markdown);
        expect(md("Text:\n\t- a\n\t- b\n")).toBe("Text: - a - b\n");
        expect(md("Text\n    # not a heading\n")).toBe(
            "Text # not a heading\n",
        );
        expect(md("Text\n    > not a quote\n")).toBe("Text > not a quote\n");
        expect(md("Text\n    1. not a list\n")).toBe("Text 1. not a list\n");
        expect(md("Text\n    ---\n")).toBe("Text ---\n");
    }
    // only 1 starts an ordered list that interrupts a paragraph
    expect(stable("Text\n2. stays a line\n", "a.md")).toBe(
        "Text\n2. stays a line\n",
    );
    // wrapping never starts a line with a list marker
    expect(
        stable("aaaaaaaaaa bbbbbbbb - cc dd\n", "a.md", {
            lineWidth: 20,
            markdown: { proseWrap: "always" },
        }),
    ).toBe("aaaaaaaaaa bbbbbbbb -\ncc dd\n");
});
