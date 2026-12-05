import Config from "@aljazmc/config";
import defaults from "../../../src/config.ts";
import Lintero from "../../../src/lintero.ts";
import type { Rules } from "../../../src/rules.ts";
import { lint, settings } from "../lint.ts";
import { assist } from "./organize.ts";

test("is on by default, and off with assist or the action off", () => {
    const source = 'import B from "b";\nimport A from "a";\n';
    const all = (rules: Rules) =>
        new Lintero(rules).lint(source, "a.ts").length;
    expect(all(Config.merge(defaults.rules, { preset: "none" }))).toBe(1);
    expect(all(settings(assist))).toBe(1);
    expect(
        all(
            settings({
                ...assist,
                assist: {
                    enabled: true,
                    actions: { source: { organizeImports: "off" } },
                },
            }),
        ),
    ).toBe(0);
    expect(
        lint(source, "a.ts", {
            preset: "none",
            assist: {
                enabled: true,
                actions: { source: { organizeImports: "warn" } },
            },
        }),
    ).toEqual(["1:1 assist/source/organizeImports Sort these imports."]);
    // only modules, not JSON
    expect(lint("[1]\n", "a.json", assist)).toEqual([]);
});
