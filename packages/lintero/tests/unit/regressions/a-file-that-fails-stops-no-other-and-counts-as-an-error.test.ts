import { lintFiles } from "../../../src/files.ts";
import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("a file that fails stops no other, and counts as an error", () => {
    const log: string[] = [];
    const lintero = new Lintero(settings());
    const counts = lintFiles(
        [
            { file: "a.js", path: "/a.js", text: "debugger;\n" },
            { file: "b.js", path: "/b.js", text: "debugger;\n" },
            { file: "c.js", path: "/c.js", text: "debugger;\n" },
        ],
        (file) => {
            if (file === "b.js") throw new TypeError("a bug");
            return lintero;
        },
        { log: (line) => log.push(line) },
    );
    expect(counts).toEqual({ error: 3, warn: 0, info: 0 });
    expect(log[0]).toMatch(/^error: a\.js:1:1 lint\/suspicious\/noDebugger/);
    expect(log[1]).toMatch(
        /^error: b\.js: lintero failed, please report it: TypeError: a bug/,
    );
    expect(log[2]).toMatch(/^error: c\.js:1:1 lint\/suspicious\/noDebugger/);
});
