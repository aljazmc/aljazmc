import { check, failure } from "./check.ts";

test("the other matchers", () => {
    check(undefined).toBeUndefined();
    check(null).toBeNull();
    check(Number.NaN).toBeNaN();
    check("x").toBeTruthy();
    check(0).toBeFalsy();
    check(0).toBeDefined();
    check(2).toBeGreaterThan(1);
    check(2).toBeGreaterThanOrEqual(2);
    check(1).toBeLessThan(2);
    check(1).toBeLessThanOrEqual(1);
    check(0.1 + 0.2).toBeCloseTo(0.3);
    check(new TypeError()).toBeInstanceOf(Error);
    check([1, 2]).toContain(2);
    check("abc").toContain("b");
    check([{ a: 1 }]).toContainEqual({ a: 1 });
    check([1, 2]).toHaveLength(2);
    check({ a: { b: [1] } }).toHaveProperty("a.b[0]", 1);
    check({ a: 1 }).not.toHaveProperty("b");
    check("abc").toMatch(/b/);
    check("abc").toMatch("bc");
    expect(failure(() => check(1).toBeGreaterThan(2))).toBe(
        "expect(received).toBeGreaterThan(expected)\n\nExpected: > 2\nReceived:   1",
    );
    expect(failure(() => check([1]).toHaveLength(2))).toBe(
        "expect(received).toHaveLength(expected)\n\nExpected length: 2\nReceived length: 1\nReceived value:  [1]",
    );
});
