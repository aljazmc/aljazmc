import Format from "../../../../src/expect/format.ts";

test("cycles are marked", () => {
    const a: Record<string, unknown> = {};
    a.self = a;
    expect(Format.inline(a)).toBe('{"self": [Circular]}');
});
