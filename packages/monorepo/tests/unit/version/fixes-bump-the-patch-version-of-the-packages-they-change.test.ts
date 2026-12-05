import { commit, plan, useVersion } from "./version.ts";

useVersion();

test("fixes bump the patch version of the packages they change", () => {
    commit("packages/a/src.ts", "fix: a");
    expect(plan()).toEqual([
        {
            name: "@x/a",
            from: "0.1.0",
            to: "0.1.1",
            level: "patch",
            tag: "@x/a@0.1.1",
        },
    ]);
});
