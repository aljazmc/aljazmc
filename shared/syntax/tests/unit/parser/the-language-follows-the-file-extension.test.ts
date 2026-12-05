import { isMarkdown, language } from "../../../src/index.ts";

test("the language follows the file extension", () => {
    expect(language("a.ts")).toEqual({
        json: false,
        typescript: true,
        jsx: false,
    });
    expect(language("a.mjs")).toEqual({
        json: false,
        typescript: false,
        jsx: true,
    });
    expect(language("a.jsonc")?.json).toBe(true);
    expect(language("a.md")).toBeUndefined();
    expect(isMarkdown("a.md")).toBe(true);
    expect(isMarkdown("README.MARKDOWN")).toBe(true);
    expect(isMarkdown("a.mdx")).toBe(false);
});
