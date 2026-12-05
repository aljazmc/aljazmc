import Equality from "../../../../src/expect/equality.ts";

test("special objects compare by their values", () => {
    expect(Equality.equals(new Date(1), new Date(1))).toBe(true);
    expect(Equality.equals(/a/g, /a/i)).toBe(false);
    expect(Equality.equals(new Set([{ a: 1 }]), new Set([{ a: 1 }]))).toBe(
        true,
    );
    expect(Equality.equals(new Map([["a", [1]]]), new Map([["a", [1]]]))).toBe(
        true,
    );
    expect(Equality.equals(Number.NaN, Number.NaN)).toBe(true);
    expect(Equality.equals(0, -0)).toBe(false);
});
