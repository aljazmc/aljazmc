import defaults from "../../../src/config.ts";
import { commit, plan, useVersion } from "./version.ts";

useVersion();

test("chores and documentation bump the patch version, other commits do not bump", () => {
    commit("packages/a/src.ts", "chore: a");
    commit("packages/a/README.md", "docs: a");
    commit("packages/b/src.ts", "test: b");
    commit("packages/b/x.ts", "not conventional");
    expect(plan().map(({ name, to }) => ({ name, to }))).toEqual([
        { name: "@x/a", to: "0.1.1" },
    ]);
    expect(
        plan({
            bump: { ...defaults.rules.bump, chore: false, docs: false },
        }),
    ).toEqual([]);
});
