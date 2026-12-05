import { readFileSync } from "node:fs";
import { join } from "node:path";
import { development, plan, write } from "../../release.ts";
import { commit, root, useRepository } from "./repository.ts";

useRepository();

test("writes the versions in, released or last, and keeps the rest of package.json", () => {
    commit("feat: b", "packages/b/src/index.ts");
    const before = readFileSync(join(root, "packages/a/package.json"), "utf8");
    expect(write(root, plan(root))).toEqual([
        "@x/config 0.3.0",
        "@x/a 0.9.0",
        "@x/b 1.3.0",
    ]);
    expect(readFileSync(join(root, "packages/a/package.json"), "utf8")).toBe(
        before.replace(development, "0.9.0"),
    );
    expect(
        JSON.parse(readFileSync(join(root, "packages/b/package.json"), "utf8"))
            .version,
    ).toBe("1.3.0");
    // a private package is left as it is
    expect(
        readFileSync(join(root, "packages/hidden/package.json"), "utf8"),
    ).toContain(development);
});
