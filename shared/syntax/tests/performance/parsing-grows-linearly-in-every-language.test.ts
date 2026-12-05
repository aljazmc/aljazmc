import { growth, linear } from "../../../../tests/growth.ts";
import {
    css,
    html,
    markdown,
    typescript,
    yaml,
} from "../../../../tests/sources.ts";
import {
    parse,
    parseCss,
    parseHtml,
    parseMarkdown,
    parseYaml,
} from "../../src/index.ts";

test.each([
    {
        language: "TypeScript",
        make: typescript,
        work: (source: string) =>
            parse(source, { typescript: true, jsx: false }),
        size: 50,
    },
    { language: "Markdown", make: markdown, work: parseMarkdown, size: 200 },
    { language: "CSS", make: css, work: parseCss, size: 400 },
    { language: "YAML", make: yaml, work: parseYaml, size: 1000 },
    { language: "HTML", make: html, work: parseHtml, size: 800 },
])("$language", async ({ make, work, size }) => {
    expect(await growth(make, work, size)).toBeLessThan(linear);
});
