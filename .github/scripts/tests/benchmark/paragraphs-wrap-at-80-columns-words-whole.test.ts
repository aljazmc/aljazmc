import { wrap } from "../../benchmark.ts";

test("paragraphs wrap at 80 columns, words whole", () => {
    const text = wrap(`${"word ".repeat(40)}end`);
    for (const line of text.split("\n"))
        expect(line.length).toBeLessThanOrEqual(80);
    expect(text.replace(/\n/g, " ")).toBe(`${"word ".repeat(40)}end`);
});
