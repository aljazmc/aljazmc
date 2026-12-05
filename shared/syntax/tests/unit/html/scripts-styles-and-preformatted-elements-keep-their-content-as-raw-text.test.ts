import { type Html, parseHtml } from "../../../src/index.ts";
import { tree } from "./tree.ts";

test("scripts, styles and preformatted elements keep their content as raw text", () => {
    const [pre, script] = parseHtml(
        "<pre>\n  <b>a</b>\n</pre><script>if (a < b) x = '</p>';</script>",
    ).children as Html.Element[];
    expect(pre).toMatchObject({ raw: true });
    expect(tree(pre?.children ?? [])).toEqual(["\n  <b>a</b>\n"]);
    expect(tree(script?.children ?? [])).toEqual(["if (a < b) x = '</p>';"]);
});
