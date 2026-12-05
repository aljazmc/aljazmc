import { join } from "node:path";
import { root, testero, useProject, write } from "./project.ts";

useProject();

test("__dirname and __filename describe the source file, of CommonJS too", async () => {
    write(
        "src/paths.cjs",
        "module.exports = { dir: __dirname, file: __filename };\n",
    );
    write(
        "src/own.mjs",
        [
            'import { dirname } from "node:path";',
            'import { fileURLToPath } from "node:url";',
            "const __filename = fileURLToPath(import.meta.url);",
            "const __dirname = dirname(__filename);",
            "export const own = { dir: __dirname, file: __filename };",
            "",
        ].join("\n"),
    );
    write(
        "tests/paths.test.ts",
        [
            'import paths from "../src/paths.cjs";',
            'import { own } from "../src/own.mjs";',
            "",
            'test("describe", () => {',
            "    expect(paths.dir).toMatch(/\\/src$/);",
            "    expect(paths.file).toMatch(/\\/src\\/paths\\.cjs$/);",
            "    expect(own.file).toMatch(/\\/src\\/own\\.mjs$/);",
            "    expect(__filename).toMatch(/\\/tests\\/paths\\.test\\.ts$/);",
            "    expect(__dirname).toBe(import.meta.dirname);",
            "});",
            "",
        ].join("\n"),
    );
    // a script, with no import statements, keeps its lines and columns
    write(
        "tests/script.test.js",
        [
            'test("fails", () => {',
            '    expect(__filename).toBe("x");',
            "});",
            "",
        ].join("\n"),
    );
    const { output } = await testero();
    expect(output).toContain("✓ describe");
    expect(output).toContain(
        `Received: ${JSON.stringify(join(root, "tests/script.test.js"))}`,
    );
    expect(output).toContain('> 2 |     expect(__filename).toBe("x");');
    expect(output).toContain("at tests/script.test.js:2:24");
});
