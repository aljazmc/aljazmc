import Config from "../../../src/config.ts";
import { root, useRoot } from "./root.ts";

useRoot();

test("defaults are used without a config file", async () => {
    const config = await Config.load(
        "tool",
        { ignore: ["bin"], rules: {} },
        root,
    );
    expect([...config.files()].sort()).toEqual(["c.log", "src/a.ts"]);
});
