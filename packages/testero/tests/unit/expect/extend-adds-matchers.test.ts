import { check, failure } from "./check.ts";

test("extend adds matchers", () => {
    check.extend({
        toBeEven(received: number) {
            return {
                pass: received % 2 === 0,
                message: () => `expected ${received} to be even`,
            };
        },
    });
    check(2).toBeEven();
    expect(failure(() => check(3).toBeEven())).toBe("expected 3 to be even");
});
