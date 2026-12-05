import Expect from "../../../src/expect/expect.ts";
import { check, failure } from "./check.ts";

test("extend changes the matchers of its own expect only", () => {
    const first = new Expect().create();
    const second = new Expect().create();
    first.extend({
        toBe: () => ({ pass: true, message: () => "" }),
    });
    first(1).toBe(2);
    expect(failure(() => second(1).toBe(2))).toContain("Expected: 2");
    expect(failure(() => check(1).toBe(2))).toContain("Expected: 2");
    expect(typeof second(1).toBeEven).toBe("undefined");
});
