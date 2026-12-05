import { run } from "./run.ts";

test("hooks run around tests from the outside in", async () => {
    const calls: string[] = [];
    await run(({ describe, test, hook }) => {
        hook("beforeAll")(() => void calls.push("beforeAll"));
        hook("beforeEach")(() => void calls.push("beforeEach"));
        hook("afterEach")(() => void calls.push("afterEach"));
        hook("afterAll")(() => void calls.push("afterAll"));
        describe("inner", () => {
            hook("beforeEach")(() => void calls.push("inner beforeEach"));
            hook("afterEach")(() => void calls.push("inner afterEach"));
            test("a", () => void calls.push("test a"));
        });
        test("b", () => void calls.push("test b"));
    });
    expect(calls).toEqual([
        "beforeAll",
        "beforeEach",
        "inner beforeEach",
        "test a",
        "inner afterEach",
        "afterEach",
        "beforeEach",
        "test b",
        "afterEach",
        "afterAll",
    ]);
});
