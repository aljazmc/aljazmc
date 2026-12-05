/** A temporary folder for each test, where the configs are. */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export let root: string;

/** Makes the folder before each test and removes it after. */
export function useRoot() {
    beforeEach(() => {
        root = mkdtempSync(join(tmpdir(), "config-"));
        mkdirSync(join(root, "src/bin"), { recursive: true });
        writeFileSync(join(root, "src/a.ts"), "");
        writeFileSync(join(root, "src/bin/b.js"), "");
        writeFileSync(join(root, "c.log"), "");
    });
    afterEach(() => rmSync(root, { recursive: true }));
}
