import Ignore from "../../../src/ignore.ts";

test("braces list alternatives", () => {
    const ignore = new Ignore(["*.{test,spec}.{ts,js}", "{a,b}/c"]);
    expect(ignore.matches("x/a.test.ts")).toBe(true);
    expect(ignore.matches("a.spec.js")).toBe(true);
    expect(ignore.matches("a.unit.ts")).toBe(false);
    expect(ignore.matches("b/c")).toBe(true);
    expect(ignore.matches("d/c")).toBe(false);
});
