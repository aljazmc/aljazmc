import Collector from "../../../src/collector.ts";
import Runner from "../../../src/runner.ts";
import { statuses } from "./run.ts";

test("fail ends the running test at once, nothing when idle", async () => {
    const collector = new Collector();
    const runner = new Runner({ timeout: 5000 });
    collector.test("waits for done", (done) => {
        setTimeout(() => runner.fail(new Error("thrown in a timer")), 1);
        void done;
    });
    collector.test("runs after", () => {});
    collector.close();
    expect(runner.fail(new Error("idle"))).toBe(false);
    const start = performance.now();
    const { results } = await runner.run(collector.root);
    expect(performance.now() - start).toBeLessThan(1000);
    expect(statuses(results)).toEqual([
        "waits for done: failed",
        "runs after: passed",
    ]);
    expect(String(results[0]?.errors[0])).toContain("thrown in a timer");
    expect(runner.fail(new Error("idle"))).toBe(false);
});
