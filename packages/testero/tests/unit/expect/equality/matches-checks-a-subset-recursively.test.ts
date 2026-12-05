import Equality from "../../../../src/expect/equality.ts";

test("matches checks a subset, recursively", () => {
    expect(Equality.matches({ a: 1, b: { c: 2, d: 3 } }, { b: { c: 2 } })).toBe(
        true,
    );
    expect(Equality.matches({ a: [1, 2] }, { a: [1] })).toBe(false);
});
