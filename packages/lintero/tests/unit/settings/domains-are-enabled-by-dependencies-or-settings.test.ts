import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("domains are enabled by dependencies or settings", () => {
    const source = "test.only('a', () => {});";
    const lintero = (rules: object, manifest = {}) =>
        new Lintero(settings(rules), manifest)
            .lint(source, "a.js")
            .map((d) => d.category);
    expect(lintero({})).toEqual([]);
    expect(lintero({}, { devDependencies: { jest: "^30.5.2" } })).toEqual([
        "lint/suspicious/noFocusedTests",
    ]);
    expect(lintero({}, { devDependencies: { jest: "^25.0.0" } })).toEqual([]);
    expect(lintero({ domains: { test: "recommended" } })).toEqual([
        "lint/suspicious/noFocusedTests",
    ]);
    expect(
        lintero(
            { domains: { test: "none" } },
            { dependencies: { vitest: "1.0.0" } },
        ),
    ).toEqual([]);
});
