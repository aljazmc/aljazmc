import { run, statuses } from "./run.ts";

test("failures, timeouts, done callbacks and failing hooks", async () => {
    const results = await run(({ describe, test, hook }) => {
        test("throws", () => {
            throw new Error("boom");
        });
        test("rejects", async () => {
            throw new Error("later");
        });
        test("times out", () => new Promise(() => {}), 20);
        test("done", (done) => {
            setTimeout(done, 1);
        });
        test("done with an error", (done) => done(new Error("failed")));
        describe("setup", () => {
            hook("beforeAll")(() => {
                throw new Error("no setup");
            });
            test("never runs", () => {});
        });
    });
    expect(statuses(results)).toEqual([
        "throws: failed",
        "rejects: failed",
        "times out: failed",
        "done: passed",
        "done with an error: failed",
        "setup never runs: failed",
    ]);
    expect(String(results[2]?.errors[0])).toContain(
        "Exceeded timeout of 20 ms",
    );
    expect(String(results[5]?.errors[0])).toContain("no setup");
});
