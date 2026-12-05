import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("groups take a preset, rules and domains override it", () => {
    const source = "debugger;\ntest.only('a', () => {});\n";
    const lintero = (rules: object) =>
        new Lintero(settings(rules))
            .lint(source, "a.js")
            .map((d) => d.category.replace(/^lint\/\w+\//, ""))
            .sort();
    expect(
        lintero({
            preset: "none",
            suspicious: { preset: "recommended" },
        }),
    ).toEqual(["noDebugger"]);
    expect(lintero({ suspicious: { preset: "all" } })).toEqual([
        "noDebugger",
        "noFocusedTests",
    ]);
    expect(lintero({ suspicious: { preset: "none" } })).toEqual([]);
    expect(
        lintero({ preset: "none", suspicious: { recommended: true } }),
    ).toEqual(["noDebugger"]);
    expect(
        lintero({ suspicious: { preset: "none", recommended: true } }),
    ).toEqual([]);
    expect(
        lintero({ suspicious: { preset: "none", noDebugger: "on" } }),
    ).toEqual(["noDebugger"]);
    expect(
        lintero({
            domains: { test: "none" },
            suspicious: { preset: "all" },
        }),
    ).toEqual(["noDebugger"]);
    expect(
        lintero({
            domains: { test: "all" },
            suspicious: { preset: "none" },
        }),
    ).toEqual(["noFocusedTests"]);
});
