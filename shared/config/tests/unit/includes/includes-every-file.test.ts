import Includes from "../../../src/includes.ts";

test("** includes every file", () => {
    expect(new Includes(["**"]).matches("src/a/b.ts")).toBe(true);
});
