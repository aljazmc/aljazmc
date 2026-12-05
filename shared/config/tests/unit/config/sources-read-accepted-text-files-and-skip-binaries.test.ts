import { writeFileSync } from "node:fs";
import { join } from "node:path";
import Config from "../../../src/config.ts";
import { root, useRoot } from "./root.ts";

useRoot();

test("sources read accepted text files and skip binaries", async () => {
    writeFileSync(join(root, "src/a.ts"), "const a = 1;");
    writeFileSync(join(root, "src/c.ts"), "binary\0data");
    const config = await Config.load(
        "tool",
        { ignore: ["bin"], rules: {} },
        root,
    );
    const sources = [...config.sources((file) => file.endsWith(".ts"))];
    expect(sources).toEqual([
        {
            file: "src/a.ts",
            path: join(root, "src/a.ts"),
            text: "const a = 1;",
        },
    ]);
});
