import Lintero from "../../../src/lintero.ts";
import { organized } from "../../biome/cases.ts";
import { hash, line, recorded } from "../../biome/recording.ts";
import { settings } from "../lint.ts";

const biome = recorded();

test.each(organized)("$name", ({ source }) => {
    const { diagnostics, fixed = "" } = biome.organized[hash({ source })] ?? {};
    // the action alone, without the rules
    const lintero = new Lintero(
        settings({ preset: "none", assist: { enabled: true } }),
    );
    // reported where Biome reports it
    expect(lintero.lint(source, "a.ts").map(line).sort()).toEqual(diagnostics);
    // and organized like biome check --write, once
    expect(lintero.fix(source, "a.ts")).toBe(fixed);
    expect(lintero.fix(fixed, "a.ts")).toBe(fixed);
});
