import { type Html, parseHtml, tagOf } from "../../../src/index.ts";

test("tags are known exactly or lower-cased, void and self-closing elements close themselves", () => {
    const [div, svg, custom] = parseHtml(
        '<DIV CLASS="a"></div><svg><feBlend/><foreignobject></foreignobject></svg><my-el/>',
    ).children as Html.Element[];
    expect(div).toMatchObject({ name: "DIV", tag: "div" });
    expect(div?.attributes[0]).toMatchObject({
        name: "CLASS",
        value: { raw: '"a"', text: "a", quote: '"' },
    });
    expect(svg?.children).toMatchObject([
        { tag: "feBlend", selfClosing: true, closing: null },
        { tag: null },
    ]);
    expect(custom).toMatchObject({ tag: null, selfClosing: true });
    expect(tagOf("CIRCLE")).toBe("circle");
    expect(tagOf("fegaussianblur")).toBeNull();
});
