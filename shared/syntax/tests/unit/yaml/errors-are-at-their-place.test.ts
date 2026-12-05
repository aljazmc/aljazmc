import { ParseError, parseYaml } from "../../../src/index.ts";

test("errors are at their place", () => {
    const error = (source: string) => {
        try {
            parseYaml(source);
        } catch (caught) {
            return caught instanceof ParseError ? caught.position : undefined;
        }
    };
    expect(error("a:\n\tb: 1\n")).toBe(3);
    expect(error("a: b: c\n")).toBe(4);
    expect(error("a: 1\n  b: 2\n")).toBe(7);
    expect(error("[a\n")).toBe(0);
});
