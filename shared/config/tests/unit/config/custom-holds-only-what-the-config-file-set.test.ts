import { writeFileSync } from "node:fs";
import { join } from "node:path";
import Config from "../../../src/config.ts";
import { root, useRoot } from "./root.ts";

useRoot();

test("custom holds only what the config file set", async () => {
    writeFileSync(
        join(root, "tool.config.js"),
        "export default { rules: { b: 3 } };",
    );
    const config = await Config.load(
        "tool",
        { ignore: [], rules: { a: 1, b: 2 } },
        root,
    );
    expect(config.custom).toEqual({ rules: { b: 3 } });
});
