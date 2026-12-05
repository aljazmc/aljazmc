import Ignore from "../../../src/ignore.ts";

test("path is anchored to root and covers its contents", () => {
    const ignore = new Ignore(["packages/testero/tests"]);
    expect(ignore.matches("packages/testero/tests")).toBe(true);
    expect(ignore.matches("packages/testero/tests/unit/a.ts")).toBe(true);
    expect(ignore.matches("x/packages/testero/tests")).toBe(false);
    expect(ignore.matches("packages/lintero/tests")).toBe(false);
});
