import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { root, testero, useProject, write } from "./project.ts";

useProject();

test("import.meta describes the source file, keeping lines and columns", async () => {
    write("src/meta.mjs", "export const url = import.meta.url;\n");
    write(
        "tests/meta.test.mjs",
        [
            'import { url } from "../src/meta.mjs";',
            "const dirname = import.meta.dirname;",
            "",
            'test("describes", () => {',
            "    expect(url).toMatch(/\\/src\\/meta\\.mjs$/);",
            '    expect(dirname).toBe(import.meta.filename.replace(/\\/[^/]*$/, ""));',
            "});",
            'test("fails", () => {',
            '    expect(import.meta.url).toBe("x");',
            "});",
            "",
        ].join("\n"),
    );
    const { output } = await testero();
    expect(output).toContain("✓ describes");
    expect(output).toContain(
        `Received: "${pathToFileURL(join(root, "tests/meta.test.mjs")).href}"`,
    );
    expect(output).toContain('>  9 |     expect(import.meta.url).toBe("x");');
    expect(output).toContain("at tests/meta.test.mjs:9:29");
});
