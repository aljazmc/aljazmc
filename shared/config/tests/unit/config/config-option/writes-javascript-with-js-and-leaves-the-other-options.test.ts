import { rmSync } from "node:fs";
import { join } from "node:path";
import { root, useRoot } from "../root.ts";
import { init, useInit } from "./init.ts";

useRoot();
useInit();

test("writes JavaScript with js, and leaves the other options", () => {
    expect(init("--config", "js").output).toEqual(["created: tool.config.js"]);
    rmSync(join(root, "tool.config.js"));
    expect(init("--config", "--write").output).toEqual([
        "created: tool.config.ts",
    ]);
});
