/** An .editorconfig of several sections, for the tests of EditorConfig. */
import EditorConfig from "../../../src/editorconfig.ts";

export const editorconfig = new EditorConfig(
    [
        "root = true",
        "",
        "[*]",
        "indent_style = space",
        "indent_size = 2",
        "end_of_line = crlf",
        "insert_final_newline = false",
        "",
        "# Makefiles need tabs",
        "[{Makefile,*.mk}]",
        "indent_style = tab",
        "indent_size = tab",
        "tab_width = 8",
    ].join("\n"),
);
