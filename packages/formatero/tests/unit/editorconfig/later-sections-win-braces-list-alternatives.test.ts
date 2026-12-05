import { editorconfig } from "./editorconfig.ts";

test("later sections win, braces list alternatives", () => {
    expect(editorconfig.rules("Makefile")).toMatchObject({
        indentStyle: "tab",
        indentWidth: 8,
    });
    expect(editorconfig.rules("build/rules.mk")).toMatchObject({
        indentStyle: "tab",
    });
});
