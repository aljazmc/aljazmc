import { check, failure } from "./check.ts";

test("deep matchers show a diff", () => {
    check({ a: [1, 2] }).toEqual({ a: [1, 2] });
    check({ a: 1, b: 2 }).toMatchObject({ a: 1 });
    expect(failure(() => check({ a: 1 }).toEqual({ a: 2 }))).toBe(
        'expect(received).toEqual(expected) // deep equality\n\n- Expected\n+ Received\n\n  {\n-   "a": 2,\n+   "a": 1,\n  }',
    );
});
