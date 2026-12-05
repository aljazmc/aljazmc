import { format } from "../format.ts";

test("CSS fences in Markdown are formatted", () => {
    expect(format("```css\na{color:red}\n```\n", "a.md")).toBe(
        "```css\na {\n    color: red;\n}\n```\n",
    );
});
