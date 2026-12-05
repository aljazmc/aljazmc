import { lint } from "../lint.ts";

test("HTML files are linted unless html.enabled is false", () => {
    const source = '<html><body><img src="a.png"></body></html>\n';
    expect(lint(source, "a.html")).toEqual([
        "1:1 lint/a11y/useHtmlLang Provide a lang attribute when using the html element.",
        "1:13 lint/a11y/useAltText Provide a text alternative through the alt, aria-label, or aria-labelledby attribute.",
    ]);
    expect(lint(source, "a.htm")).toHaveLength(2);
    expect(lint(source, "a.html", { html: { enabled: false } })).toEqual([]);
    expect(lint("<div><span></div>\n", "a.html")).toEqual([
        "1:12 parse Expected a matching closing tag but instead found '</div>'.",
    ]);
});
