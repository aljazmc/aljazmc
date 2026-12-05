import Lintero from "../../../src/lintero.ts";
import { cases } from "../../biome/cases.ts";
import { hash, line, recorded } from "../../biome/recording.ts";
import { only, settings } from "../lint.ts";

const biome = recorded();

test.each(cases)("$rule in $file: $source", (c) => {
    const { rule, file, options, files = {}, source } = c;
    const turbo = files["turbo.json"];
    const received = new Lintero(
        settings(only(rule, { level: "on", options })),
        {},
        undefined,
        {
            ...(turbo && { turbo: JSON.parse(turbo) }),
            read: (path) => files[path],
        },
    )
        .lint(source, file)
        .map(line);
    expect(received.sort()).toEqual(biome.cases[hash(c)]);
});
