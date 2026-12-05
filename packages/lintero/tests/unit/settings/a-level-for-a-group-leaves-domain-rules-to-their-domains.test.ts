import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("a level for a group leaves domain rules to their domains", () => {
    const source = "debugger;\ntest.only('a', () => {});\n";
    const lintero = (rules: object) =>
        new Lintero(settings(rules))
            .lint(source, "a.js")
            .map((d) => `${d.category} ${d.severity}`)
            .sort();
    expect(lintero({ preset: "all", suspicious: "info" })).toEqual([
        "lint/suspicious/noDebugger info",
    ]);
    expect(
        lintero({
            domains: { test: "recommended" },
            suspicious: "info",
        }),
    ).toEqual([
        "lint/suspicious/noDebugger info",
        "lint/suspicious/noFocusedTests info",
    ]);
    expect(lintero({ domains: { test: "all" }, suspicious: "off" })).toEqual(
        [],
    );
});
