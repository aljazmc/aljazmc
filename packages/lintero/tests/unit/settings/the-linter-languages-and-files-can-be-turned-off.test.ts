import { lint } from "../lint.ts";

test("the linter, languages and files can be turned off", () => {
    expect(lint("debugger;", "a.js", { enabled: false })).toEqual([]);
    expect(
        lint("debugger;", "a.js", { javascript: { enabled: false } }),
    ).toEqual([]);
    expect(
        lint('{ "a": 1, "a": 2 }', "a.json", {
            json: { enabled: false },
        }),
    ).toEqual([]);
    expect(lint("debugger;", "src/a.js", { includes: ["lib/**"] })).toEqual([]);
    expect(lint("debugger;", "src/a.js", { includes: ["**", "!src"] })).toEqual(
        [],
    );
    expect(lint("debugger;", "a.md")).toEqual([]);
});
