import Includes from "../../../src/includes.ts";

test("positive globs select files", () => {
    const includes = new Includes(["src/**/*.ts"]);
    expect(includes.matches("src/a.ts")).toBe(true);
    expect(includes.matches("src/b/c.ts")).toBe(true);
    expect(includes.matches("tests/a.ts")).toBe(false);
});
