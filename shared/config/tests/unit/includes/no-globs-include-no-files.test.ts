import Includes from "../../../src/includes.ts";

test("no globs include no files", () => {
    expect(new Includes([]).matches("src/a.ts")).toBe(false);
});
