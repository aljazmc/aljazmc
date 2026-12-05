import { check, failure } from "./check.ts";

test("passing matchers return nothing, failing ones throw", () => {
    expect(check(1).toBe(1)).toBeUndefined();
    expect(failure(() => check(1).toBe(2))).toBe(
        "expect(received).toBe(expected) // Object.is equality\n\nExpected: 2\nReceived: 1",
    );
    expect(failure(() => check(1).not.toBe(1))).toBe(
        "expect(received).not.toBe(expected) // Object.is equality\n\nExpected: not 1",
    );
});
