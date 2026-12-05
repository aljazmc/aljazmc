import { format } from "../format.ts";

test("HTML is formatted when enabled, .htm too, styles as CSS", () => {
    const messy = "<DIV>x</DIV>\n";
    expect(format(messy, "a.html")).toBe(messy);
    expect(format(messy, "a.html", { html: { enabled: true } })).toBe(
        "<div>x</div>\n",
    );
    expect(format(messy, "a.HTM", { html: { enabled: true } })).toBe(
        "<div>x</div>\n",
    );
    // styles are formatted as CSS at the level of the element
    expect(
        format("<style>\na{color:red}\n</style>\n", "a.html", {
            html: { enabled: true },
        }),
    ).toBe("<style>\na {\n    color: red;\n}\n</style>\n");
    // HTML ends with a newline unless HTML says otherwise
    expect(
        format("<p></p>", "a.html", {
            trailingNewline: false,
            html: { enabled: true },
        }),
    ).toBe("<p></p>\n");
    expect(
        format("<p></p>", "a.html", {
            html: { enabled: true, trailingNewline: false },
        }),
    ).toBe("<p></p>");
});
