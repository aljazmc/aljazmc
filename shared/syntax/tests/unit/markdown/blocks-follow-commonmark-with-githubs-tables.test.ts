import { type Markdown, parseMarkdown } from "../../../src/index.ts";
import { shape } from "./shape.ts";

test("blocks follow CommonMark, with GitHub's tables", () => {
    const root = parseMarkdown(
        "# Title\n\nText *with* `code`\nand more.\n\n> - a\n>   1. b\n\n    code\n\n<div>\nhtml\n</div>\n\n| a | b |\n| - | :-: |\n| 1 | 2 |\n\n***\n",
    );
    expect(shape(root.children)).toEqual([
        { Heading: ["Text"] },
        {
            Paragraph: [
                "Text",
                { Emphasis: ["Text"] },
                "Text",
                "Code",
                "Break",
                "Text",
            ],
        },
        {
            BlockQuote: [
                {
                    List: [
                        {
                            ListItem: [
                                { Paragraph: ["Text"] },
                                {
                                    List: [
                                        {
                                            ListItem: [{ Paragraph: ["Text"] }],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        "CodeBlock",
        "HtmlBlock",
        { Table: ["TableRow", "TableRow"] },
        "ThematicBreak",
    ]);
    const table = root.children[5] as Markdown.Table;
    expect(table.alignments).toEqual([null, "center"]);
    expect(table.rows[1]?.cells.map((cell) => cell.text)).toEqual(["1", "2"]);
});
