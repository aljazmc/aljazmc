import { readFileSync } from "node:fs";
import { join } from "node:path";
import Config from "../../../../src/config.ts";
import { root, useRoot } from "../root.ts";
import { defaults, init, useInit } from "./init.ts";

useRoot();
useInit();

test("writes the defaults as TypeScript, which loads as the defaults", async () => {
    expect(init("--config")).toEqual({
        given: true,
        output: ["created: tool.config.ts"],
    });
    expect(readFileSync(join(root, "tool.config.ts"), "utf8")).toBe(
        [
            "export default {",
            '    ignore: [".git", "node_modules"],',
            "    rules: {",
            "        enabled: true,",
            "        width: 80,",
            "        globals: [],",
            "        domains: {},",
            '        "content-type": null,',
            "        patterns: [",
            '            "**/__tests__/**/*.{js,jsx,ts,tsx}",',
            '            "**/*.{spec,test}.{js,jsx,ts,tsx}",',
            "        ],",
            "    },",
            "};",
            "",
        ].join("\n"),
    );
    const config = await Config.load("tool", defaults, root);
    expect(config.custom).toEqual(defaults);
});
