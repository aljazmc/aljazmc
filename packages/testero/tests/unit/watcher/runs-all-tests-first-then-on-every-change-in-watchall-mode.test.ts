import { settle, watching } from "./watching.ts";

test("runs all tests first, then on every change in watchAll mode", async () => {
    const { watcher, runs, change, output } = watching("all");
    watcher.start();
    expect(runs.map((run) => run.files)).toEqual([undefined]);
    runs[0]?.finish();
    await settle();
    expect(output()).toContain("Watching for changes");

    change("coverage/lcov.info");
    await settle();
    expect(runs).toHaveLength(1);
    change("src/a.ts");
    change("src/b.ts");
    await settle();
    expect(runs.map((run) => run.files)).toEqual([undefined, undefined]);
    watcher.close();
});
