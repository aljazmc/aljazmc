import { type Css, parseCss } from "../../../src/index.ts";

test("rules, at-rules, declarations and comments", () => {
    const sheet = parseCss(
        "/* a */\n@media screen { a > .b:hover, c { color: red !important; } }\n@import 'x.css';\n",
    );
    expect(sheet.comments.map((comment) => comment.value)).toEqual(["/* a */"]);
    const [media, imports] = sheet.children as Css.AtRule[];
    expect(media?.keyword).toBe("media");
    expect(imports?.semicolon).toBe(true);
    const rule = media?.block?.children[0] as Css.Rule;
    const [first, second] = rule.selectors?.children ?? [];
    expect(
        first?.children.map((compound) => compound.combinator?.value ?? null),
    ).toEqual([null, ">"]);
    expect(second?.children[0]?.element).toMatchObject({ name: "c" });
    const declaration = rule.block.children[0] as Css.Declaration;
    expect(declaration).toMatchObject({
        property: "color",
        value: [{ type: "Identifier", value: "red" }],
        important: { keyword: "important" },
    });
});
