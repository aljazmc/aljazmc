import { format } from "../format.ts";

test("Markdown formats the code of its fences, unless formatEmbeds is false", () => {
    const source = "* a\n\n```ts\nlet  a\n```\n";
    expect(format(source, "a.md")).toBe("- a\n\n```ts\nlet a;\n```\n");
    expect(format(source, "a.md", { markdown: { formatEmbeds: false } })).toBe(
        "- a\n\n```ts\nlet  a\n```\n",
    );
    expect(format(source, "a.md", { javascript: { enabled: false } })).toBe(
        "- a\n\n```ts\nlet  a\n```\n",
    );
    expect(
        format(source, "a.md", {
            javascript: { lineEnding: "crlf", trailingNewline: true },
        }),
    ).toBe("- a\n\n```ts\nlet a;\n```\n");
    expect(format("```js\n#!/usr/bin/env node\nlet  a\n```\n", "a.md")).toBe(
        "```js\n#!/usr/bin/env node\nlet  a\n```\n",
    );
});
