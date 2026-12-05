import {
    commit,
    git,
    manifest,
    monorepo,
    origin,
    useVersion,
    version,
} from "./version.ts";

useVersion();

test("a dry run returns the steps without changing anything", () => {
    commit("packages/a/src.ts", "fix: a");
    const head = git.run(["rev-parse", "HEAD"]);
    const { steps } = monorepo().version({ push: true, dryRun: true });
    expect(steps).toEqual([
        {
            type: "file",
            file: "packages/a/package.json",
            text: manifest("@x/a", "0.1.1", {
                devDependencies: { "@x/shared": "workspace:*" },
            }),
            version: "0.1.1",
        },
        { type: "git", args: ["add", "--", "packages/a/package.json"] },
        {
            type: "git",
            args: [
                "commit",
                "-q",
                "-m",
                "version: update @x/a to v0.1.1",
                "--",
                "packages/a/package.json",
            ],
        },
        {
            type: "git",
            args: [
                "tag",
                "-a",
                "@x/a@0.1.1",
                "-m",
                "version: update @x/a to v0.1.1",
            ],
        },
        {
            type: "git",
            args: [
                "push",
                "-q",
                "--atomic",
                "origin",
                "HEAD",
                "refs/tags/@x/a@0.1.1",
            ],
        },
    ]);
    expect(version("packages/a/package.json")).toBe("0.1.0");
    expect(git.run(["rev-parse", "HEAD"])).toBe(head);
    expect(git.run(["tag", "-l", "@x/a@0.1.1"])).toBe("");
    expect(origin.run(["rev-parse", "main"])).toBe(
        origin.run(["rev-parse", "@x/a@0.1.0^{commit}"]),
    );
});
