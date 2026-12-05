import { testero, useProject, write } from "./project.ts";

useProject();

test("compiles TypeScript tests with their imports and reports them", async () => {
    write(
        "tests/math.test.ts",
        [
            'import { add } from "../src/math.ts";',
            "",
            'describe("add", () => {',
            '    test("adds", () => {',
            "        expect(add(1, 2)).toBe(3);",
            "    });",
            '    test.todo("subtracts");',
            "});",
            "",
        ].join("\n"),
    );
    const { passed, output } = await testero();
    expect(passed).toBe(true);
    expect(output).toContain(" PASS  tests/math.test.ts");
    expect(output).toMatch(/ {4}✓ adds/);
    expect(output).toContain("✎ todo subtracts");
    expect(output).toMatch(/Tests: +1 todo, 1 passed, 2 total/);
});
