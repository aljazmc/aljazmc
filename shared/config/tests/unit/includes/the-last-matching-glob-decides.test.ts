import Includes from "../../../src/includes.ts";

test("the last matching glob decides", () => {
    const includes = new Includes([
        "**",
        "!src/generated",
        "src/generated/keep.ts",
    ]);
    expect(includes.matches("src/a.ts")).toBe(true);
    expect(includes.matches("src/generated/b.ts")).toBe(false);
    expect(includes.matches("src/generated/keep.ts")).toBe(true);
});
