import { check, failure } from "./check.ts";

test("toThrow checks what a function throws", () => {
    const thrower = () => {
        throw new TypeError("bad value");
    };
    check(thrower).toThrow();
    check(thrower).toThrow("bad");
    check(thrower).toThrow(/value$/);
    check(thrower).toThrow(TypeError);
    check(thrower).toThrow(new Error("bad value"));
    check(() => {}).not.toThrow();
    expect(failure(() => check(() => {}).toThrow())).toBe(
        "expect(received).toThrow()\n\nReceived function did not throw",
    );
    expect(failure(() => check(thrower).toThrow("good"))).toBe(
        'expect(received).toThrow(expected)\n\nExpected substring: "good"\nReceived message: "bad value"',
    );
});
