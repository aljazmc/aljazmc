import { growth, linear } from "../../../../tests/growth.ts";
import {
    css,
    html,
    markdown,
    typescript,
    yaml,
} from "../../../../tests/sources.ts";
import { format } from "../unit/format.ts";

test.each([
    { language: "TypeScript", make: typescript, file: "a.ts", size: 20 },
    { language: "Markdown", make: markdown, file: "a.md", size: 50 },
    { language: "CSS", make: css, file: "a.css", size: 50 },
    { language: "YAML", make: yaml, file: "a.yml", size: 250 },
    { language: "HTML", make: html, file: "a.html", size: 60 },
])("$language", async ({ make, file, size }) => {
    const rules = { html: { enabled: true } };
    expect(
        await growth(make, (source) => format(source, file, rules), size),
    ).toBeLessThan(linear);
});
