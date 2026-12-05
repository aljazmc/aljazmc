import { lint } from "../lint.ts";

test("a comment suppresses rules on the line of the next token", () => {
    expect(
        lint(
            "// biome-ignore lint/suspicious/noDebugger: testing\ndebugger;",
            "a.js",
        ),
    ).toEqual([]);
    expect(
        lint("// biome-ignore lint/suspicious: testing\ndebugger;", "a.js"),
    ).toEqual([]);
    expect(lint("// lintero-ignore lint: testing\ndebugger;", "a.js")).toEqual(
        [],
    );
    // a trailing comment suppresses the following line
    expect(
        lint("debugger; // biome-ignore lint: testing\nlet a = 1;", "a.js"),
    ).toEqual([
        "1:1 lint/suspicious/noDebugger This is an unexpected use of the debugger statement.",
    ]);
});
