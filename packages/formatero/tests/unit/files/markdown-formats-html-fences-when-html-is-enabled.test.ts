import { format } from "../format.ts";

test("Markdown formats html fences when HTML is enabled", () => {
    const source = "```html\n<DIV   class=x>x</DIV>\n```\n";
    expect(format(source, "a.md")).toBe(source);
    expect(format(source, "a.md", { html: { enabled: true } })).toBe(
        '```html\n<div class="x">x</div>\n```\n',
    );
});
