import { run, statuses } from "./run.ts";

test("only, skip and todo", async () => {
    const results = await run(({ describe, test }) => {
        test("a", () => {});
        test.only("b", () => {});
        test.skip("c", () => {});
        test.todo("d");
        describe.only("e", () => {
            test("f", () => {});
        });
    });
    expect(statuses(results)).toEqual([
        "a: skipped",
        "b: passed",
        "c: skipped",
        "d: todo",
        "e f: passed",
    ]);
});
