import { yaml } from "./yaml.ts";

test("content after an indentation indicator moves with its key", () => {
    // the indicator counts from the key's indentation
    expect(yaml("a:\n  b: |2\n      x\n     y\n")).toBe(
        "a:\n    b: |2\n        x\n       y\n",
    );
    expect(yaml("- |1\n   x\n")).toBe("- |1\n   x\n");
    expect(yaml("--- |2\n   x\n")).toBe("---\n|2\n   x\n");
});
