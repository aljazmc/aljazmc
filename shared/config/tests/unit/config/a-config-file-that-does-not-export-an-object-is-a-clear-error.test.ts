import { writeFileSync } from "node:fs";
import { join } from "node:path";
import Config from "../../../src/config.ts";
import { root, useRoot } from "./root.ts";

useRoot();

test("a config file that does not export an object is a clear error", async () => {
    const defaults = { ignore: [], rules: {} };
    writeFileSync(join(root, "tool.config.js"), "export default () => ({});\n");
    await expect(Config.load("tool", defaults, root)).rejects.toThrow(
        "tool.config.js must export default an object, like { ignore: [], rules: {} }, not function.",
    );
    writeFileSync(join(root, "other.config.js"), "export default [];\n");
    await expect(Config.load("other", defaults, root)).rejects.toThrow(
        "not an array.",
    );
    writeFileSync(
        join(root, "third.config.js"),
        'export default { ignore: "dist" };\n',
    );
    await expect(Config.load("third", defaults, root)).rejects.toThrow(
        "third.config.js: ignore must be a list of strings.",
    );
    // no default export keeps the defaults
    writeFileSync(join(root, "empty.config.js"), "export const a = 1;\n");
    expect((await Config.load("empty", defaults, root)).rules).toEqual({});
});
