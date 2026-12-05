import { editorconfig } from "./editorconfig.ts";

test("reads indentation, line endings and final newlines", () => {
    expect(editorconfig.rules("src/a.ts")).toEqual({
        indentStyle: "space",
        indentWidth: 2,
        lineEnding: "crlf",
        trailingNewline: false,
    });
});
