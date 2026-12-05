import { testero, useProject, write } from "./project.ts";

useProject();

test("files that do not compile fail to run", async () => {
    write("tests/broken.test.ts", 'test("a", () => {\n');
    const { passed, output } = await testero();
    expect(passed).toBe(false);
    expect(output).toContain("● Test suite failed to run");
});
