import Format from "../../../../src/expect/format.ts";

test("values print like Jest's pretty-format", () => {
    expect(Format.inline("a")).toBe('"a"');
    expect(Format.inline(-0)).toBe("-0");
    expect(Format.inline(10n)).toBe("10n");
    expect(Format.inline([1, { a: undefined }])).toBe('[1, {"a": undefined}]');
    expect(Format.inline(new Map([[1, "a"]]))).toBe('Map {1 => "a"}');
    expect(Format.inline(new Error("boom"))).toBe("[Error: boom]");
    expect(Format.inline(function named() {})).toBe("[Function named]");
    expect(Format.value({ a: [1] })).toBe('{\n  "a": [\n    1,\n  ],\n}');
});
