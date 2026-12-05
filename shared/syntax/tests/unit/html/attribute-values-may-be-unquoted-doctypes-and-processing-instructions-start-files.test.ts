import { type Html, parseHtml } from "../../../src/index.ts";

test("attribute values may be unquoted, doctypes and processing instructions start files", () => {
    const root = parseHtml(
        '<?xml version="1.0"?>\n<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN">\n<a href=x/y title=\'t\' hidden></a>',
    );
    expect(root.instruction).toMatchObject({ name: "xml" });
    expect(root.doctype).toMatchObject({
        keyword: "DOCTYPE",
        name: "html",
        literal: "PUBLIC",
        identifiers: ['"-//W3C//DTD HTML 4.01//EN"'],
    });
    const [a] = root.children as Html.Element[];
    expect(a?.attributes.map((attribute) => attribute.value?.text)).toEqual([
        "x/y",
        "t",
        undefined,
    ]);
});
