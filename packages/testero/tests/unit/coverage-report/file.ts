import type { FileCoverage } from "../../../src/coverage.ts";

export const file = (
    lines: [number, number][],
    functions: [string, number, number][] = [],
    loaded = true,
): FileCoverage => ({
    file: "src/a.ts",
    lines: new Map(lines),
    functions: new Map(
        functions.map(([name, line, count]) => [
            `${line}:1`,
            { name, line, count },
        ]),
    ),
    loaded,
});
