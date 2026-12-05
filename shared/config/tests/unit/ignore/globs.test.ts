import Ignore from "../../../src/ignore.ts";

test("globs", () => {
    const ignore = new Ignore(["*.log", "packages/*/bin", "**/tmp/?.ts"]);
    expect(ignore.matches("a/b/error.log")).toBe(true);
    expect(ignore.matches("packages/lintero/bin/main.js")).toBe(true);
    expect(ignore.matches("packages/a/b/bin")).toBe(false);
    expect(ignore.matches("tmp/a.ts")).toBe(true);
    expect(ignore.matches("x/y/tmp/b.ts")).toBe(true);
    expect(ignore.matches("x/tmp/ab.ts")).toBe(false);
});
