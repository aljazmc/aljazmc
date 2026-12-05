import Ignore from "../../../src/ignore.ts";

test("name matches files and directories at any depth", () => {
    const ignore = new Ignore(["node_modules", "README.md"]);
    expect(ignore.matches("node_modules")).toBe(true);
    expect(ignore.matches("a/node_modules/b.js")).toBe(true);
    expect(ignore.matches("packages/x/README.md")).toBe(true);
    expect(ignore.matches("src/readme.ts")).toBe(false);
});
