import Equality from "../../../../src/expect/equality.ts";

test("cycles are equal when they have the same shape", () => {
    const a: Record<string, unknown> = { name: "x" };
    const b: Record<string, unknown> = { name: "x" };
    a.self = a;
    b.self = b;
    expect(Equality.equals(a, b)).toBe(true);
});
