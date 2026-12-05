import { format } from "../format.ts";

test("HTML must close its elements, like Biome", () => {
    const html = { html: { enabled: true } };
    expect(() => format("<div><span></div>\n", "a.html", html)).toThrow(
        "1:12 Expected a matching closing tag but instead found '</div>'.",
    );
    expect(() => format("<p>a\n", "a.html", html)).toThrow(
        "2:1 Expected a closing tag but instead found the end of the file.",
    );
    expect(() => format("<p>a < b</p>\n", "a.html", html)).toThrow(
        /^1:6 Unescaped `<`/,
    );
    expect(() => format("<br></br>\n", "a.html", html)).toThrow(
        /^1:5 Void elements should not have a closing tag/,
    );
    expect(() => format("---\na: 1\n---\n<p></p>\n", "a.html", html)).toThrow(
        /Frontmatter is only valid inside Astro files/,
    );
    // errors in scripts are at their place in the file
    expect(() =>
        format("<p></p>\n<script>const = 1</script>\n", "a.html", html),
    ).toThrow(/^2:15 /);
});
