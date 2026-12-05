import Includes from "../../../src/includes.ts";

test("negated globs exclude what earlier globs included", () => {
    const includes = new Includes(["**", "!**/*.test.ts"]);
    expect(includes.matches("src/a.ts")).toBe(true);
    expect(includes.matches("src/a.test.ts")).toBe(false);
});
