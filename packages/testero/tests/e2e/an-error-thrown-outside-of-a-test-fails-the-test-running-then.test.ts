import { testero, useProject, write } from "./project.ts";

useProject();

test("an error thrown outside of a test fails the test running then", async () => {
    write(
        "tests/timer.test.ts",
        [
            'test("throws in a timer", (done) => {',
            // under Jest, which catches real ones first, the event is emitted
            "    setTimeout(",
            '        () => process.emit("uncaughtException", new Error("from a timer")),',
            "        1,",
            "    );",
            "    void done;",
            "});",
            'test("runs after", () => {});',
            "",
        ].join("\n"),
    );
    const start = performance.now();
    const { passed, output } = await testero();
    expect(performance.now() - start).toBeLessThan(4000);
    expect(passed).toBe(false);
    expect(output).toContain("✕ throws in a timer");
    expect(output).toContain("Error: from a timer");
    expect(output).toContain("✓ runs after");
    expect(output).not.toContain("Test suite failed to run");
});
