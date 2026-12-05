import { commit, git, monorepo, useVersion, version } from "./version.ts";

useVersion();

test("existing tags are not overwritten", () => {
    commit("packages/a/src.ts", "fix: a");
    git.run(["tag", "@x/a@0.1.1"]);
    expect(() => monorepo().version({ write: true })).toThrow(
        "The tag @x/a@0.1.1 exists already.",
    );
    expect(version("packages/a/package.json")).toBe("0.1.0");
});
