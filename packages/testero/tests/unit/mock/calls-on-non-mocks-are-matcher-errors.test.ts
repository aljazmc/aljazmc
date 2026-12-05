import { check, failure } from "../expect/check.ts";

test("calls on non mocks are matcher errors", () => {
    expect(failure(() => check(() => {}).toHaveBeenCalled())).toContain(
        "received value must be a mock or spy function",
    );
});
