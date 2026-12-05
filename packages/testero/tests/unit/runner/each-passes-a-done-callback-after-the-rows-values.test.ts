import { run, statuses } from "./run.ts";

test("each passes a done callback after the row's values", async () => {
    const results = await run(({ test }) => {
        test.each([[1], [2]])("done %i", (_n, done) => {
            setTimeout(() => (done as (error?: unknown) => void)(), 1);
        });
        test.each([[3]])("done with an error %i", (n, done) =>
            (done as (error?: unknown) => void)(new Error(`row ${n}`)),
        );
    });
    expect(statuses(results)).toEqual([
        "done 1: passed",
        "done 2: passed",
        "done with an error 3: failed",
    ]);
    expect(String(results[2]?.errors[0])).toContain("row 3");
});
