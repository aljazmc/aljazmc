import { plan } from "../../release.ts";
import { commit, root, useRepository } from "./repository.ts";

useRepository();

test("a change releases its package, and through a dependency what uses it", () => {
    commit("fix: config", "shared/config/src/index.ts");
    commit("feat: b", "packages/b/src/index.ts");
    commit("version: update @x/b to v1.2.1", "packages/b/version.txt");
    expect(plan(root)).toEqual([
        {
            name: "@x/config",
            dir: "shared/config",
            from: "0.3.0",
            to: "0.3.1",
            level: "patch",
            tag: "@x/config@0.3.1",
            commits: ["fix: config"],
        },
        {
            name: "@x/a",
            dir: "packages/a",
            from: "0.9.0",
            to: "0.9.1",
            level: "patch",
            tag: "@x/a@0.9.1",
            commits: ["fix: config"],
        },
        {
            name: "@x/b",
            dir: "packages/b",
            from: "1.2.0",
            to: "1.3.0",
            level: "minor",
            tag: "@x/b@1.3.0",
            commits: ["feat: b"],
        },
    ]);
});
