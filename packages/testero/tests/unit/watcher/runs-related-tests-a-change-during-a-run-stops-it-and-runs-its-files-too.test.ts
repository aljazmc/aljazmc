import { settle, watching } from "./watching.ts";

test("runs related tests, a change during a run stops it and runs its files too", async () => {
    const { watcher, runs, change } = watching("related", async () => [
        "tests/a.test.ts",
    ]);
    watcher.start();
    runs[0]?.finish();
    await settle();

    change("src/a.ts");
    await settle();
    expect(runs[1]?.files).toEqual(["tests/a.test.ts"]);
    change("src/a.ts");
    await settle();
    expect(runs[1]?.stopped).toBe(true);
    expect(runs[2]?.files).toEqual(["tests/a.test.ts"]);

    watcher.close();
    expect(runs[2]?.stopped).toBe(true);
    change("src/a.ts");
    await settle();
    expect(runs).toHaveLength(3);
});
