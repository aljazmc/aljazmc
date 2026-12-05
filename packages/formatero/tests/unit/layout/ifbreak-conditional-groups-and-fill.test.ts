import {
    conditionalGroup,
    fill,
    group,
    hardline,
    ifBreak,
    line,
    softline,
} from "../../../src/printer/doc.ts";
import { layout } from "./layout.ts";

test("ifBreak, conditional groups and fill", () => {
    expect(layout(group(["a", ifBreak("broken", "flat"), softline]), 10)).toBe(
        "aflat",
    );
    expect(
        layout(
            conditionalGroup([
                "too long for the line",
                group(["short", hardline, "x"]),
            ]),
        ),
    ).toBe("short\nx");
    expect(layout(fill(["aaaa", line, "bbbb", line, "cccc"]), 10)).toBe(
        "aaaa bbbb\ncccc",
    );
});
