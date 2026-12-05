import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { root, useRoot } from "../root.ts";
import { config } from "./files.ts";

useRoot();

test("files that are not UTF-8 are reported and skipped, a byte order mark stays", () => {
    writeFileSync(join(root, "latin1.txt"), Buffer.from([0x63, 0xe9, 0x0a]));
    writeFileSync(join(root, "bom.txt"), "﻿text\n");
    writeFileSync(join(root, "binary.bin"), Buffer.from([1, 0, 2]));
    const { config: found, warnings } = config(["src", "c.log"]);
    expect([...found.sources()].map(({ file, text }) => [file, text])).toEqual([
        ["bom.txt", "﻿text\n"],
    ]);
    expect(warnings).toEqual(["latin1.txt: not UTF-8, left out."]);
});
