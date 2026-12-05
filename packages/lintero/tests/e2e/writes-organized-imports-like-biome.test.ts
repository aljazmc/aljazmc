import { readFileSync } from "node:fs";
import { join } from "node:path";
import { organized } from "../biome/cases.ts";
import { hash, recorded } from "../biome/recording.ts";
import { lintero, project, useProjects } from "./command-line.ts";

useProjects();

test("reports unorganized imports like Biome, --write organizes them like biome check --write", async () => {
    const biome = recorded();
    const module = organized.find(
        ({ source }) => biome.organized[hash({ source })]?.fixed !== source,
    );
    if (!module) throw new Error("no such module of Biome");
    const { diagnostics, fixed } =
        biome.organized[hash({ source: module.source })] ?? {};
    const directory = project(
        { "a.ts": module.source },
        { preset: "none", assist: { enabled: true } },
    );
    const check = await lintero(directory, ["a.ts"]);
    expect(check.lines).toEqual(diagnostics);
    expect(check.code).toBe(1);
    const write = await lintero(directory, ["--write", "a.ts"]);
    expect(write).toEqual({ lines: [], fixed: true, code: 0 });
    expect(readFileSync(join(directory, "a.ts"), "utf8")).toBe(fixed);
});
