import { format } from "../format.ts";

test("text files are reindented line by line, a tab is one level", () => {
    expect(format("a:\n  b:\n\t\tc\n", "a.toml")).toBe(
        "a:\n    b:\n        c\n",
    );
});
