import Matcher from "../../../src/matcher.ts";

/** Expressions like those globs translate into, of config and of `.editorconfig`. */
const sources = [
    "",
    "a",
    "a\\.ts",
    "[^/]*",
    "[^/]*\\.ts",
    "(?:.*/)?[^/]*\\.ts",
    "src/.*",
    "src/(?:.*/)?[^/]*x[^/]*y[^/]*z",
    "(?:a|b)/c",
    "(?:[^/]*\\.(?:js|json)|biome\\.jsonc)",
    "(?:.*/)?(?!/)[ab]\\.json",
    "(?:.*/)?[^/a-c]?\\.md",
    "(?:1|2|3)",
    "a(?:b|)c",
    "(?:.*/)?[^/]*a[^/]*a[^/]*a[^/]*b",
    "\\{a\\}\\.js",
];

const texts = [
    "",
    "a",
    "ab",
    "a.ts",
    "b.ts",
    "x/a.ts",
    "x/y/a.ts",
    "a.tsx",
    "src/a",
    "src/1x2y3z",
    "src/a/b/xyz",
    "src/x/y/z",
    "a/c",
    "b/c",
    "c/c",
    "a.json",
    "x/b.json",
    "/a.json",
    "biome.jsonc",
    "d.md",
    "a.md",
    "x/.md",
    "2",
    "ac",
    "abc",
    "abbc",
    "aXaYaZb",
    "x/aab",
    "{a}.js",
    "a\nb",
];

test("the automaton matches like the regular expression", () => {
    const differences: string[] = [];
    for (const source of sources) {
        const automaton = new Matcher(source, 0);
        const regex = new RegExp(`^(?:${source})$`);
        for (const text of texts)
            if (automaton.test(text) !== regex.test(text))
                differences.push(`${source} on ${JSON.stringify(text)}`);
    }
    expect(differences).toEqual([]);
});
