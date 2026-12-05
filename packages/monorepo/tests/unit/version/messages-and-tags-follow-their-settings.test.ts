import { commit, git, monorepo, plan, useVersion } from "./version.ts";

useVersion();

test("messages and tags follow their settings", () => {
    commit("packages/a/src.ts", "fix: a");
    commit("README.md", "feat: docs");
    const rules = {
        message: "chore(release): {name} {version}",
        tag: "{name}/v{version}",
        rootTag: "release-{version}",
    };
    for (const tag of ["@x/a/v0.1.0", "@x/b/v1.2.3", "release-1.0.0"])
        git.run(["tag", tag, "HEAD~2"]);
    monorepo(rules).version({ write: true });
    expect(git.run(["log", "-2", "--format=%s"]).split("\n")).toEqual([
        "chore(release): @x/a 0.1.1",
        "chore(release): root 1.1.0",
    ]);
    expect(
        git.run(["tag", "-l", "@x/a/v0.1.1", "release-1.1.0"]).split("\n"),
    ).toEqual(["@x/a/v0.1.1", "release-1.1.0"]);
    // its own commits are known by the message setting
    expect(plan(rules)).toEqual([]);
});
