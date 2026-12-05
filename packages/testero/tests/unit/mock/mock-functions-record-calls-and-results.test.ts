import Mocks from "../../../src/mock.ts";
import { check, failure } from "../expect/check.ts";

test("mock functions record calls and results", () => {
    const fn = Mocks.fn((a: number, b: number) => a + b);
    expect(fn(1, 2)).toBe(3);
    expect(fn.mock.calls).toEqual([[1, 2]]);
    expect(fn.mock.results).toEqual([{ type: "return", value: 3 }]);
    check(fn).toHaveBeenCalledWith(1, 2);
    check(fn).toHaveBeenCalledTimes(1);
    check(fn).toHaveReturnedWith(3);
    expect(failure(() => check(fn).toHaveBeenCalledWith(2))).toBe(
        "expect(received).toHaveBeenCalledWith(...expected)\n\nExpected: 2\nReceived\n  1: 1, 2\n\nNumber of calls: 1",
    );
});
