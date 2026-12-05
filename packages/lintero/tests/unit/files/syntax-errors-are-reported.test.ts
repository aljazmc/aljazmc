import { lint } from "../lint.ts";

test("syntax errors are reported", () => {
    expect(lint("const = ;")).toEqual([expect.stringMatching(/^1:7 parse /)]);
});
