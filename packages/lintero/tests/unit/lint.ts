/** Lints with lintero's settings, as `line:column category message` lines. */
import Config from "@aljazmc/config";
import defaults from "../../src/config.ts";
import Lintero from "../../src/lintero.ts";
import type { Rules } from "../../src/rules.ts";

/** The settings, without assist actions unless they are given, like `biome lint`. */
export const settings = (rules: object = {}): Rules =>
    Config.merge(
        Config.merge(defaults.rules, { assist: { enabled: false } }),
        rules,
    );

export const lint = (source: string, file = "a.ts", rules: object = {}) =>
    new Lintero(settings(rules))
        .lint(source, file)
        .map((d) => `${d.line}:${d.column} ${d.category} ${d.message}`);

/** Only one rule, given as `group/rule`. */
export const only = (rule: string, level: unknown = "on") => {
    const [group, name] = rule.split("/") as [string, string];
    return { preset: "none", [group]: { [name]: level } };
};
