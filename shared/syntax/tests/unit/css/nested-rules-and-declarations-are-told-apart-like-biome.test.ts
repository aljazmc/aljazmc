import { type Css, parseCss } from "../../../src/index.ts";

test("nested rules and declarations are told apart like Biome", () => {
    const sheet = parseCss("a { b:hover { x: 1 } c: d; &.e { } }\n");
    const block = (sheet.children[0] as Css.Rule).block;
    expect(block.children.map((child) => child.type)).toEqual([
        "Rule",
        "Declaration",
        "Rule",
    ]);
});
