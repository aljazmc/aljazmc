import Ignore from "../../../src/ignore.ts";

test("a leading / or ./ anchors to the root, dots are literal", () => {
    const ignore = new Ignore(["/build", "./dist", "a.b"]);
    expect(ignore.matches("build")).toBe(true);
    expect(ignore.matches("build/x.js")).toBe(true);
    expect(ignore.matches("src/build/x.js")).toBe(false);
    expect(ignore.matches("./dist/x.js")).toBe(true);
    expect(ignore.matches("src/dist")).toBe(false);
    expect(ignore.matches("axb")).toBe(false);
});
