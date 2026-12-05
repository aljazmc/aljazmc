import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cases } from "../biome/cases.ts";
import { hash, recorded } from "../biome/recording.ts";
import { formatero, project, useProjects } from "./command-line.ts";

useProjects();

test("checks fail where biome format does, --write writes what it does, once", async () => {
    const biome = recorded();
    // a case Biome formats, and one it finds formatted already
    const changed = cases.find(
        (c) => biome.cases[hash(c)]?.formattedAlready === false,
    );
    const unchanged = cases.find(
        (c) => biome.cases[hash(c)]?.formattedAlready === true,
    );
    for (const c of [changed, unchanged]) {
        if (!c) throw new Error("no such case of Biome");
        const { formatted, formattedAlready } = biome.cases[hash(c)] ?? {};
        const directory = project({
            "formatero.config.js": `export default ${JSON.stringify({ rules: c.rules })};\n`,
            [c.file]: c.input,
        });
        const check = await formatero(directory, [c.file]);
        expect(check.code).toBe(formattedAlready ? 0 : 1);
        const write = await formatero(directory, ["--write", c.file]);
        expect(write).toEqual({
            output: formattedAlready ? "" : `formatted: ${c.file}\n`,
            code: 0,
        });
        expect(readFileSync(join(directory, c.file), "utf8")).toBe(formatted);
        expect(await formatero(directory, [c.file])).toEqual({
            output: "",
            code: 0,
        });
    }
});
