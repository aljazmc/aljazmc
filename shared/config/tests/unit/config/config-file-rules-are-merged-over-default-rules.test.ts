import { writeFileSync } from "node:fs";
import { join } from "node:path";
import Config from "../../../src/config.ts";
import { root, useRoot } from "./root.ts";

useRoot();

test("config file rules are merged over default rules", async () => {
    writeFileSync(
        join(root, "tool.config.js"),
        "export default { rules: { b: 3 } };",
    );
    const config = await Config.load(
        "tool",
        { ignore: [], rules: { a: 1, b: 2 } },
        root,
    );
    expect(config.rules).toEqual({ a: 1, b: 3 });
});
