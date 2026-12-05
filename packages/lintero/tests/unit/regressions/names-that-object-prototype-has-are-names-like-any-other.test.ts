import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("names that Object.prototype has are names like any other", () => {
    const all = settings({
        preset: "all",
        nursery: "on",
        domains: { react: "all", test: "all", qwik: "all" },
    });
    const lintero = new Lintero(all);
    const templates: [string, string][] = [
        ["a.ts", "N.call(a);\nN.only('x', () => {});\nReact.N(a);\n"],
        ["a.tsx", 'x = <div role="N" aria-N="true" />;\n'],
        ["a.html", '<div role="N" N="a" aria-N="x" align="y"></div>\n'],
        ["a.css", "a { N: red; width: 1N; color: N(1); }\n"],
    ];
    // `__proto__` and `hasOwnProperty` have rules of their own
    for (const name of ["constructor", "toString", "valueOf"])
        for (const [file, template] of templates) {
            // columns move with the length of the name, lines and rules not
            const categories = (text: string) =>
                lintero.lint(text, file).map((d) => `${d.line} ${d.category}`);
            expect(categories(template.replaceAll("N", name))).toEqual(
                categories(template.replaceAll("N", "zzqq")),
            );
        }
});
