import { Dependencies } from "../../../src/watcher.ts";

test("dependencies find the tests a change concerns, remembering their files", async () => {
    const graph: Record<string, string[]> = {
        "a.test.ts": ["a.test.ts", "src/a.ts", "src/shared.ts"],
        "b.test.ts": ["b.test.ts", "src/b.ts", "src/shared.ts"],
    };
    const listed: string[] = [];
    const dependencies = new Dependencies(async (file) => {
        listed.push(file);
        if (!graph[file]) throw new Error("does not compile");
        return graph[file];
    });
    const tests = ["a.test.ts", "b.test.ts", "broken.test.ts"];
    const related = (...changed: string[]) =>
        dependencies.related(tests, new Set(changed));

    expect(await related("src/a.ts")).toEqual(["a.test.ts", "broken.test.ts"]);
    listed.length = 0;
    expect(await related("src/shared.ts")).toEqual([
        "a.test.ts",
        "b.test.ts",
        "broken.test.ts",
    ]);
    // only the tests whose files changed are listed again
    listed.length = 0;
    expect(await related("src/b.ts")).toEqual(["b.test.ts", "broken.test.ts"]);
    expect(listed).toEqual(["b.test.ts", "broken.test.ts"]);
    // a test that drops an import still runs for the change
    graph["a.test.ts"] = ["a.test.ts"];
    expect(await related("a.test.ts", "src/a.ts")).toEqual([
        "a.test.ts",
        "broken.test.ts",
    ]);
    expect(await related("src/a.ts")).toEqual(["broken.test.ts"]);
});
