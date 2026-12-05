import { commit, git, monorepo, origin, useVersion } from "./version.ts";

useVersion();

test("push pushes the branch with the new tags", () => {
    commit("packages/a/src.ts", "fix: a");
    monorepo().version({ push: true });
    expect(origin.run(["rev-parse", "main"])).toBe(
        git.run(["rev-parse", "HEAD"]),
    );
    expect(origin.run(["rev-parse", "@x/a@0.1.1^{commit}"])).toBe(
        git.run(["rev-parse", "HEAD"]),
    );
});
