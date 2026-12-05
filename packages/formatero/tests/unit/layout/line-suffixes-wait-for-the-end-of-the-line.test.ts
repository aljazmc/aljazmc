import { hardline, lineSuffix } from "../../../src/printer/doc.ts";
import { layout } from "./layout.ts";

test("line suffixes wait for the end of the line", () => {
    expect(layout(["a", lineSuffix(" // c"), "b", hardline, "d"])).toBe(
        "ab // c\nd",
    );
});
