import { testero, useProject, write } from "./project.ts";

useProject();

test("failures show the message and the code where they happened", async () => {
    write(
        "tests/failing.test.ts",
        [
            'import { add } from "../src/math.ts";',
            "",
            'test("adds wrong", () => {',
            "    const sum: number = add(1, 1);",
            "    expect(sum).toBe(3);",
            "});",
            "",
        ].join("\n"),
    );
    const { passed, output } = await testero();
    expect(passed).toBe(false);
    expect(output).toContain(" FAIL  tests/failing.test.ts");
    expect(output).toContain("● adds wrong");
    expect(output).toContain("Expected: 3\n    Received: 2");
    expect(output).toContain("> 5 |     expect(sum).toBe(3);");
    expect(output).toContain("at tests/failing.test.ts:5:17");
    expect(output).toMatch(/Test Suites: +1 failed, 1 total/);
});
