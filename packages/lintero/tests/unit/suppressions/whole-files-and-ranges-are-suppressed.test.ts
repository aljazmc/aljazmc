import { lint } from "../lint.ts";

test("whole files and ranges are suppressed", () => {
    expect(
        lint(
            "// biome-ignore-all lint/suspicious/noDebugger: testing\ndebugger;\ndebugger;",
            "a.js",
        ),
    ).toEqual([]);
    expect(
        lint(
            "// biome-ignore-start lint/suspicious/noDebugger: testing\ndebugger;\n// biome-ignore-end lint/suspicious/noDebugger: testing\ndebugger;",
            "a.js",
        ),
    ).toEqual([
        "4:1 lint/suspicious/noDebugger This is an unexpected use of the debugger statement.",
    ]);
});
