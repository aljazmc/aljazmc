import { symlinkSync } from "node:fs";
import { join } from "node:path";
import { root, useRoot } from "../root.ts";
import { config } from "./files.ts";

useRoot();

test("symlinks are followed, each folder once, broken ones are reported", () => {
    symlinkSync("src", join(root, "linked"));
    symlinkSync("missing", join(root, "dangling"));
    symlinkSync("../..", join(root, "src/bin/loop"));
    const { config: found, warnings } = config(["c.log"]);
    expect([...found.files()].sort()).toEqual([
        "linked/a.ts",
        "linked/bin/b.js",
        "src/a.ts",
        "src/bin/b.js",
    ]);
    expect(warnings).toEqual([
        "dangling: a broken symlink (its target does not exist), left out.",
    ]);
    // an ignored broken symlink is not reported
    const ignored = config(["dangling"]);
    [...ignored.config.files()];
    expect(ignored.warnings).toEqual([]);
    expect([...found.sources()].map(({ file }) => file).sort()).toContain(
        "linked/a.ts",
    );
});
