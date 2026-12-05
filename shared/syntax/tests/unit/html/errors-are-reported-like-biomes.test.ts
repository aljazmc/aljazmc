import { ParseError, parseHtml } from "../../../src/index.ts";

test("errors are reported like Biome's", () => {
    const error = (source: string) => {
        try {
            parseHtml(source);
        } catch (caught) {
            if (caught instanceof ParseError)
                return `${caught.position} ${caught.message}`;
            throw caught;
        }
    };
    expect(error("<div><span></div>")).toBe(
        "11 Expected a matching closing tag but instead found '</div>'.",
    );
    expect(error("<p>a")).toBe(
        "4 Expected a closing tag but instead found the end of the file.",
    );
    expect(error("</div>")).toBe(
        "0 This closing tag has no matching opening tag.",
    );
    expect(error("<br></br>")).toBe(
        "4 Void elements should not have a closing tag. Remove the closing tag.",
    );
    expect(error("a < b")).toBe(
        "2 Unescaped `<` bracket character. Expected a tag or escaped character.",
    );
    expect(error("<p><![endif]--></p>")).toBe(
        "4 Expected an element name but instead found '!'.",
    );
    // a declaration starting the file is read like a doctype
    expect(error("<![endif]-->")).toBeUndefined();
    expect(error("---\n---\n")).toBe(
        "0 Frontmatter is only valid inside Astro files.",
    );
    expect(error('<a b="c></a>')).toBe("5 Missing closing quote");
});
