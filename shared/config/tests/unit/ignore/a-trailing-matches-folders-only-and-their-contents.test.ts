import Ignore from "../../../src/ignore.ts";

test("a trailing / matches folders only, and their contents", () => {
    const ignore = new Ignore(["build/", "out/gen/"]);
    expect(ignore.matches("build", true)).toBe(true);
    expect(ignore.matches("build")).toBe(false);
    expect(ignore.matches("src/build", true)).toBe(true);
    expect(ignore.matches("src/build/x.js")).toBe(true);
    expect(ignore.matches("out/gen", true)).toBe(true);
    expect(ignore.matches("out/gen")).toBe(false);
    expect(ignore.matches("out/gen/x.js")).toBe(true);
});
