import { parseCss } from "../../../src/index.ts";
import { error } from "./error.ts";

test("statement at-rules need their `;`, block ones their block, `@charset` one string", () => {
    const css = (source: string) => error(() => parseCss(source));
    for (const source of [
        '@import "a.css";',
        '@charset "utf-8";',
        "@charset 'utf-8' ;",
        "@layer a;",
        "@layer a {}",
        "@unknown foo;",
        "@unknown foo {}",
        "@media print { @page { margin: 0 } }",
    ])
        expect(css(source)).toBeUndefined();
    expect(css('@import "a.css"')).toBe(
        "expected `;` but instead the file ends",
    );
    expect(css("a { @include x }")).toBe("expected `;` but instead found `}`");
    expect(css("@media screen")).toBe("expected `{` but instead the file ends");
    expect(css("@font-face;")).toBe("expected `{` but instead found `;`");
    expect(css("@import url(x) {}")).toBe("expected `;` but instead found `{`");
    expect(css("@charset;")).toBe("Expected a string but instead found ';'.");
    expect(css("@charset")).toBe(
        "Expected a string but instead found the end of the file.",
    );
    expect(css('@charset "a" "b";')).toBe(
        `Expected a string but instead found '"a" "b"'.`,
    );
    // recovering, the at-rule is skipped, an empty item, with its error
    const sheet = parseCss('@import "a.css"', { recover: true });
    expect(sheet.children.map(({ type }) => type)).toEqual(["Empty"]);
    expect(sheet.errors.map(({ message }) => message)).toEqual([
        "expected `;` but instead the file ends",
    ]);
});
