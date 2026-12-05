import { commit, git, monorepo, plan, useVersion, write } from "./version.ts";

useVersion();

test("packages without a version are not versioned", () => {
    write("packages/c/package.json", '{\n    "name": "@x/c"\n}\n');
    git.run(["add", "."]);
    git.run(["commit", "-q", "-m", "chore: c"]);
    commit("packages/c/src.ts", "feat: c");
    expect(plan()).toEqual([]);
    monorepo().version({ write: true });
    expect(git.run(["tag", "--list", "@x/c*"])).toBe("");
});
