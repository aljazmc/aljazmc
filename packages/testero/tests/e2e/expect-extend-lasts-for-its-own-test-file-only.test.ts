import { testero, useProject, write } from "./project.ts";

useProject();

test("expect.extend lasts for its own test file only", async () => {
    write(
        "tests/a.test.ts",
        [
            "expect.extend({ toBe: () => ({ pass: true, message: () => '' }) });",
            'test("overrides toBe", () => expect(1).toBe(2));',
            "",
        ].join("\n"),
    );
    write(
        "tests/b.test.ts",
        'test("has its own toBe", () => expect(() => expect(1).toBe(2)).toThrow());\n',
    );
    const { passed, output } = await testero();
    expect(output).toContain("✓ overrides toBe");
    expect(output).toContain("✓ has its own toBe");
    expect(passed).toBe(true);
});
