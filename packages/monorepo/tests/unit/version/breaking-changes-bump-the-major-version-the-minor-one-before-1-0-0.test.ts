import { commit, plan, useVersion } from "./version.ts";

useVersion();

test("breaking changes bump the major version, the minor one before 1.0.0", () => {
    commit("packages/a/src.ts", "feat!: a");
    commit("packages/b/src.ts", "refactor: b", "BREAKING CHANGE: b");
    expect(plan().map(({ name, to }) => ({ name, to }))).toEqual([
        { name: "@x/a", to: "0.2.0" },
        { name: "@x/b", to: "2.0.0" },
    ]);
});
