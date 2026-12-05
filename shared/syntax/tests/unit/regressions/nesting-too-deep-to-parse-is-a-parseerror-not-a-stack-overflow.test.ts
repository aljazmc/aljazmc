import {
    parse,
    parseCss,
    parseExpression,
    parseHtml,
    parseMarkdown,
} from "../../../src/index.ts";
import { error } from "./error.ts";

test("nesting too deep to parse is a ParseError, not a stack overflow", () => {
    const deep = 100_000;
    const js = { typescript: false, jsx: false };
    for (const run of [
        () => parse(`x = ${"[".repeat(deep)}${"]".repeat(deep)};`, js),
        () => parseExpression(`${"[".repeat(deep)}${"]".repeat(deep)}`),
        () => parseCss(`${"a { ".repeat(deep)}${"} ".repeat(deep)}`),
        () => parseHtml(`${"<div>".repeat(deep)}${"</div>".repeat(deep)}`),
        () => parseMarkdown(`${">".repeat(deep)} a\n`),
    ])
        expect(error(run)).toBe("The nesting is too deep to parse.");
    // a hundred levels are fine
    expect(
        error(() => parse(`x = ${"[".repeat(100)}${"]".repeat(100)};`, js)),
    ).toBeUndefined();
});
