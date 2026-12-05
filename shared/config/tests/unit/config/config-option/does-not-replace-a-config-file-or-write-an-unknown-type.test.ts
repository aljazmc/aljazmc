import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { root, useRoot } from "../root.ts";
import { init, useInit } from "./init.ts";

useRoot();
useInit();

test("does not replace a config file or write an unknown type", () => {
    writeFileSync(join(root, "tool.config.js"), "export default {};");
    expect(init("--config").output).toEqual(["tool.config.js already exists."]);
    expect(process.exitCode).toBe(1);
    expect(init("--config", "json").output).toEqual([
        "Unknown config file type json, use ts or js.",
    ]);
    expect(readFileSync(join(root, "tool.config.js"), "utf8")).toBe(
        "export default {};",
    );
});
