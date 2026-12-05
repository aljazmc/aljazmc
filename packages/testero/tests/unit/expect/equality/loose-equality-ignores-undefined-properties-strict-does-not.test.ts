import Equality from "../../../../src/expect/equality.ts";

test("loose equality ignores undefined properties, strict does not", () => {
    expect(Equality.equals({ a: 1, b: undefined }, { a: 1 })).toBe(true);
    expect(Equality.equals({ a: 1, b: undefined }, { a: 1 }, true)).toBe(false);
    expect(Equality.equals([undefined], [])).toBe(false);
    // biome-ignore lint/suspicious/noSparseArray: a hole differs from undefined strictly
    expect(Equality.equals([, 1], [undefined, 1], true)).toBe(false);
});
