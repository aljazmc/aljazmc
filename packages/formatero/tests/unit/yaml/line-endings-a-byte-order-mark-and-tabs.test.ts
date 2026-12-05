import { yaml } from "./yaml.ts";

test("line endings, a byte order mark and tabs", () => {
    expect(yaml("a:\r\n  b: 1\r\n")).toBe("a:\n    b: 1\n");
    expect(yaml("a:\n  b: 1\n", { lineEnding: "crlf" })).toBe(
        "a:\r\n    b: 1\r\n",
    );
    expect(yaml("\uFEFFa:   1\n")).toBe("\uFEFFa: 1\n");
    // YAML is never indented with tabs
    expect(yaml("a:\n  b: 1\n", { indentStyle: "tab" })).toBe("a:\n    b: 1\n");
    expect(yaml("")).toBe("");
});
