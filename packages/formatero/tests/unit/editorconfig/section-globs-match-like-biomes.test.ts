import EditorConfig from "../../../src/editorconfig.ts";

test("section globs match like Biome's", () => {
    const matches = (glob: string, file: string) =>
        new EditorConfig(`[${glob}]\nindent_size = 7\n`).rules(file)
            .indentWidth === 7;
    // a bracket expression in braces, and nested braces
    expect(matches("{[ab],c}.json", "a.json")).toBe(true);
    expect(matches("{[ab],c}.json", "b.json")).toBe(true);
    expect(matches("{[ab],c}.json", "c.json")).toBe(true);
    expect(matches("{[ab],c}.json", "d.json")).toBe(false);
    expect(matches("{*.{js,json},biome.jsonc}", "a.json")).toBe(true);
    expect(matches("{*.{js,json},biome.jsonc}", "biome.jsonc")).toBe(true);
    expect(matches("{*.{js,json},biome.jsonc}", "a.ts")).toBe(false);
    // a single unmatched brace makes every brace literal
    expect(matches("{a,b}}.json", "{a,b}}.json")).toBe(true);
    expect(matches("{a,b}}.json", "a}.json")).toBe(false);
    expect(matches("{a,{b,c}", "a")).toBe(false);
    // braces without a comma are literal, numeric ranges are not
    expect(matches("{a}.js", "{a}.js")).toBe(true);
    expect(matches("{a}.js", "a.js")).toBe(false);
    expect(matches("{1..3}.js", "2.js")).toBe(true);
    expect(matches("{1..3}.js", "4.js")).toBe(false);
    // `*` and `?` stay in a folder, globs with `/` start at the root
    expect(matches("a?c.js", "a/c.js")).toBe(false);
    expect(matches("[!ab].js", "c.js")).toBe(true);
    expect(matches("src/*.js", "src/a.js")).toBe(true);
    expect(matches("src/*.js", "src/x/a.js")).toBe(false);
    expect(matches("src/*.js", "x/src/a.js")).toBe(false);
    expect(matches("src/**/*.js", "src/x/a.js")).toBe(true);
    expect(matches("/root.js", "root.js")).toBe(true);
    expect(matches("/root.js", "x/root.js")).toBe(false);
    expect(matches("\\*.js", "a.js")).toBe(false);
});
