import { writeFileSync } from "node:fs";
import { join } from "node:path";
import Config from "../../../src/config.ts";
import { root, useRoot } from "./root.ts";

useRoot();

test("config file overrides defaults", async () => {
    writeFileSync(
        join(root, "tool.config.js"),
        'export default { ignore: ["*.log", "tool.config.js"] };',
    );
    const config = await Config.load(
        "tool",
        { ignore: ["bin"], rules: {} },
        root,
    );
    expect([...config.files()].sort()).toEqual(["src/a.ts", "src/bin/b.js"]);
});
