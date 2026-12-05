import { format } from "../format.ts";

test("Markdown has the line endings and final newline of its rules", () => {
    expect(
        format("# a\r\n\r\nb", "a.md", {
            markdown: { lineEnding: "crlf", trailingNewline: false },
        }),
    ).toBe("# a\r\n\r\nb");
    expect(format("\uFEFF# a\n", "a.md")).toBe("\uFEFF# a\n");
});
