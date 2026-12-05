import { cases } from "../biome/cases.ts";
import { hash, recorded } from "../biome/recording.ts";
import { lintero, project, useProjects } from "./command-line.ts";

useProjects();

test("prints what Biome reports, and exits with an error only for errors", async () => {
    const biome = recorded();
    const reported = (c: (typeof cases)[number]) => biome.cases[hash(c)] ?? [];
    // a case with an error, one with only warnings or infos and one without any
    const examples = [
        cases.find((c) => reported(c).some((l) => l.startsWith("error: "))),
        cases.find(
            (c) =>
                reported(c).length > 0 &&
                !reported(c).some((l) => l.startsWith("error: ")),
        ),
        cases.find((c) => reported(c).length === 0),
    ];
    for (const c of examples) {
        if (!c) throw new Error("no such case of Biome");
        const [group = "", name = ""] = c.rule.split("/");
        const directory = project(
            { ...c.files, [c.file]: c.source },
            {
                preset: "none",
                [group]: { [name]: { level: "on", options: c.options } },
                assist: { enabled: false },
            },
        );
        const run = await lintero(directory, [c.file]);
        expect(run.lines).toEqual(reported(c));
        expect(run.code).toBe(
            reported(c).some((l) => l.startsWith("error: ")) ? 1 : 0,
        );
    }
});
