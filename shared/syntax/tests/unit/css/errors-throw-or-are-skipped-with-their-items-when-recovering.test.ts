import { type Css, ParseError, parseCss } from "../../../src/index.ts";

test("errors throw, or are skipped with their items when recovering", () => {
    expect(() => parseCss("a { color: red")).toThrow(ParseError);
    const sheet = parseCss("a { color: }\nb { color: red; }\n", {
        recover: true,
    });
    expect(sheet.errors).toHaveLength(1);
    expect((sheet.children[1] as Css.Rule).block.children).toHaveLength(1);
});
