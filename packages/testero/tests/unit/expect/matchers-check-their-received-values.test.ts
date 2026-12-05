import { check, failure } from "./check.ts";

test("matchers check their received values", () => {
    expect(failure(() => check(1).toMatch("1"))).toContain(
        "Matcher error: received value must be a string",
    );
});
