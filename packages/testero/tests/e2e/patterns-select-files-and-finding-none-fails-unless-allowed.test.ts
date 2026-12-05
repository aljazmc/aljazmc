import { testero, useProject, write } from "./project.ts";

useProject();

test("patterns select files, and finding none fails unless allowed", async () => {
    write("tests/a.test.ts", 'test("a", () => {});\n');
    write("tests/b.test.ts", 'test("b", () => {});\n');
    const { output } = await testero({ patterns: ["b\\.test"] });
    expect(output).not.toContain("a.test.ts");
    expect(output).toContain("b.test.ts");

    expect((await testero({ patterns: ["none"] })).passed).toBe(false);
    expect(
        (await testero({ patterns: ["none"], passWithNoTests: true })).passed,
    ).toBe(true);
});
