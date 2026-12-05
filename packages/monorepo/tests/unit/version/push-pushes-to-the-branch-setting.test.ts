import { commit, git, monorepo, origin, useVersion } from "./version.ts";

useVersion();

test("push pushes to the branch setting", () => {
    commit("packages/a/src.ts", "fix: a");
    monorepo({ branch: "release" }).version({ push: true });
    expect(origin.run(["rev-parse", "release"])).toBe(
        git.run(["rev-parse", "HEAD"]),
    );
    expect(origin.run(["rev-parse", "main"])).not.toBe(
        git.run(["rev-parse", "HEAD"]),
    );
});
