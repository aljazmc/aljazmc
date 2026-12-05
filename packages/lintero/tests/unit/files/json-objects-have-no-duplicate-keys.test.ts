import { lint } from "../lint.ts";

test("JSON objects have no duplicate keys", () => {
    expect(lint('{ "a": 1, "b": { "a": 2 }, "a": 3 }', "a.json")).toEqual([
        "1:3 lint/suspicious/noDuplicateObjectKeys The key a was already declared.",
    ]);
});
