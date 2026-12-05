import { table } from "../../benchmark.ts";

test("tables have their columns padded", () => {
    expect(table(["A", "Bb"], [["xxxx", "y"]])).toBe(
        ["| A    | Bb  |", "| ---- | --- |", "| xxxx | y   |"].join("\n"),
    );
});
