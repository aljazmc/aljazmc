import { format } from "../format.ts";

test("formatero-ignore and biome-ignore suppress formatting alike", () => {
    const html = { html: { enabled: true } };
    for (const prefix of ["formatero", "biome"]) {
        expect(
            format(
                `<!-- ${prefix}-ignore format: kept -->\n<DIV>x</DIV>\n<DIV>y</DIV>\n`,
                "a.html",
                html,
            ),
        ).toBe(
            `<!-- ${prefix}-ignore format: kept -->\n<DIV>x</DIV>\n<div>y</div>\n`,
        );
        const file = `<!-- ${prefix}-ignore-all format: kept -->\n<DIV>x</DIV>\n`;
        expect(format(file, "a.html", html)).toBe(file);
        expect(
            format(
                `/* ${prefix}-ignore format: kept */\na{color:red}\nb{color:red}\n`,
                "a.css",
            ),
        ).toBe(
            `/* ${prefix}-ignore format: kept */\na{color:red}\nb {\n    color: red;\n}\n`,
        );
        const sheet = `/* ${prefix}-ignore-all format: kept */\na{color:red}\n`;
        expect(format(sheet, "a.css")).toBe(sheet);
    }
});
