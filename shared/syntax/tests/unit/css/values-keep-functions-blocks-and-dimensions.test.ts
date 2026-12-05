import { type Css, parseCss } from "../../../src/index.ts";

test("values keep functions, blocks and dimensions", () => {
    const sheet = parseCss(
        "a { width: calc(100% - 2px); grid: [a] 1fr / auto; b: url(x.png); }\n",
    );
    const [width, grid, url] = (sheet.children[0] as Css.Rule).block
        .children as Css.Declaration[];
    expect(width?.value[0]).toMatchObject({
        type: "Function",
        name: "calc",
    });
    expect(grid?.value.map((value) => value.type)).toEqual([
        "SimpleBlock",
        "Dimension",
        "Delimiter",
        "Identifier",
    ]);
    expect(url?.value[0]).toMatchObject({
        type: "Url",
        value: { value: "x.png" },
    });
});
