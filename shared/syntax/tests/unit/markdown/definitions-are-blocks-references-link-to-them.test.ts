import { type Markdown, parseMarkdown } from "../../../src/index.ts";

test("definitions are blocks, references link to them", () => {
    const root = parseMarkdown(
        '[Foo  Bar]: /url "title"\n\n[foo bar] and [baz] and [x][foo bar]\n',
    );
    const [definition, paragraph] = root.children as [
        Markdown.Definition,
        Markdown.Paragraph,
    ];
    expect([definition.label, definition.destination]).toEqual([
        "[Foo  Bar]",
        "/url",
    ]);
    expect(
        paragraph.children
            .filter((inline) => inline.type === "Link")
            .map((link) => [link.reference, link.label]),
    ).toEqual([
        ["shortcut", "[foo bar]"],
        ["full", "[foo bar]"],
    ]);
});
