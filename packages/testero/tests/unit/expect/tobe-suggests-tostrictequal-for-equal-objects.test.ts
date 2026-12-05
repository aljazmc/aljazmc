import { check, failure } from "./check.ts";

test("toBe suggests toStrictEqual for equal objects", () => {
    expect(failure(() => check({ a: 1 }).toBe({ a: 1 }))).toContain(
        'replace "toBe" with "toStrictEqual"',
    );
});
