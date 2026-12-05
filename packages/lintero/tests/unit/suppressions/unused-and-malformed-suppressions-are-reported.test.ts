import { lint } from "../lint.ts";

test("unused and malformed suppressions are reported", () => {
    expect(
        lint(
            "// biome-ignore lint/suspicious/noDebugger: testing\nfoo();",
            "a.js",
        ),
    ).toEqual([
        "1:1 suppressions/unused Suppression comment has no effect. Remove the suppression or make sure you are suppressing the correct rule.",
    ]);
    expect(
        lint("// biome-ignore lint/suspicious/noDebugger\ndebugger;", "a.js"),
    ).toEqual([
        "1:17 suppressions/parse Unexpected token, expected one of ':', '(' or whitespace. Example of suppression: // lintero-ignore lint: reason",
        "2:1 lint/suspicious/noDebugger This is an unexpected use of the debugger statement.",
    ]);
    expect(
        lint("// biome-ignore lint/suspicous: testing\nfoo();", "a.js"),
    ).toEqual([
        expect.stringContaining(
            'suppressions/parse Failed to parse category "lint/suspicous".',
        ),
    ]);
});
