import { run, statuses } from "./run.ts";

test("name patterns select tests by their full name", async () => {
    const results = await run(
        ({ describe, test }) => {
            describe("math", () => {
                test("adds", () => {});
                test("subtracts", () => {});
            });
        },
        { namePattern: /math add/ },
    );
    expect(statuses(results)).toEqual([
        "math adds: passed",
        "math subtracts: skipped",
    ]);
});
