import { check } from "../expect/check.ts";
import { run, statuses } from "./run.ts";

test("each declares a test per row", async () => {
    const results = await run(({ test }) => {
        test.each([
            [1, 2, 3],
            [2, 2, 4],
        ])("%i + %i = %i", (a, b, sum) => {
            check((a as number) + (b as number)).toBe(sum);
        });
    });
    expect(statuses(results)).toEqual([
        "1 + 2 = 3: passed",
        "2 + 2 = 4: passed",
    ]);
});
