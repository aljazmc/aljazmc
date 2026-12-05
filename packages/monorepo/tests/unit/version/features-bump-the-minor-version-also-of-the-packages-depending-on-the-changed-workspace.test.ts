import { commit, plan, useVersion } from "./version.ts";

useVersion();

test("features bump the minor version, also of the packages depending on the changed workspace", () => {
    commit("shared/s/src.ts", "feat: shared");
    commit("packages/b/src.ts", "fix(b): b");
    expect(plan()).toEqual([
        {
            name: "@x/a",
            from: "0.1.0",
            to: "0.2.0",
            level: "minor",
            tag: "@x/a@0.2.0",
        },
        {
            name: "@x/b",
            from: "1.2.3",
            to: "1.2.4",
            level: "patch",
            tag: "@x/b@1.2.4",
        },
    ]);
});
