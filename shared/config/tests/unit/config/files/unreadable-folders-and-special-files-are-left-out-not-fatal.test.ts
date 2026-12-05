import { execFileSync } from "node:child_process";
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { root, useRoot } from "../root.ts";
import { config } from "./files.ts";

useRoot();

test("unreadable folders and special files are left out, not fatal", () => {
    mkdirSync(join(root, "locked"));
    writeFileSync(join(root, "locked/x.ts"), "");
    chmodSync(join(root, "locked"), 0o000);
    execFileSync("mkfifo", [join(root, "pipe")]);
    try {
        const { config: found, warnings } = config(["c.log"]);
        expect([...found.sources()].map(({ file }) => file).sort()).toEqual([
            "src/a.ts",
            "src/bin/b.js",
        ]);
        // root reads every folder, it cannot be tested as root
        if (process.getuid?.() !== 0)
            expect(warnings).toEqual([
                "locked: the folder cannot be read (no permission), left out.",
            ]);
    } finally {
        chmodSync(join(root, "locked"), 0o755);
    }
});
