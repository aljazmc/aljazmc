import { tools } from "../../benchmark.ts";

test("the other tools are pinned to exact versions", () => {
    for (const [name, packages] of Object.entries(tools))
        for (const spec of packages)
            if (!spec.startsWith("@aljazmc/"))
                expect(`${name}: ${spec}`).toMatch(/@\d+\.\d+\.\d+$/);
});
