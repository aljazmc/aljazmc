import { growth, linear } from "../../../../tests/growth.ts";
import { css, markdown, typescript } from "../../../../tests/sources.ts";
import Lintero from "../../src/lintero.ts";
import { settings } from "../unit/lint.ts";

test.each([
    { language: "TypeScript", make: typescript, file: "a.ts", size: 20 },
    { language: "CSS", make: css, file: "a.css", size: 100 },
    { language: "Markdown", make: markdown, file: "a.md", size: 100 },
])("$language, with every rule", async ({ make, file, size }) => {
    const lintero = new Lintero(settings({ preset: "all" }));
    expect(
        await growth(make, (source) => lintero.lint(source, file), size),
    ).toBeLessThan(linear);
});
