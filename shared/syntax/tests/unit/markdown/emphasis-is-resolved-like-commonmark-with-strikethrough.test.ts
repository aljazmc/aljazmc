import { type Markdown, parseMarkdown } from "../../../src/index.ts";
import { shape } from "./shape.ts";

test("emphasis is resolved like CommonMark, with strikethrough", () => {
    const [paragraph] = parseMarkdown("***a*** __b__ ~~c~~ a_b_c\n")
        .children as [Markdown.Paragraph];
    expect(shape(paragraph.children)).toEqual([
        { Emphasis: [{ Strong: ["Text"] }] },
        "Text",
        { Strong: ["Text"] },
        "Text",
        { Strikethrough: ["Text"] },
        "Text",
    ]);
    const [links] = parseMarkdown("<http://a.b> [t](</u v> 'x')\n")
        .children as [Markdown.Paragraph];
    expect(shape(links.children)).toEqual([
        "Autolink",
        "Text",
        { Link: ["Text"] },
    ]);
    expect(links.children[2]).toMatchObject({
        type: "Link",
        destination: "</u v>",
        title: "'x'",
    });
});
