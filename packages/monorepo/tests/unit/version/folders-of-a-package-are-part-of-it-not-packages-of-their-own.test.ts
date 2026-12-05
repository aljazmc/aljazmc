import { git, manifest, plan, useVersion, write } from "./version.ts";

useVersion();

test("folders of a package are part of it, not packages of their own", () => {
    write("packages/a/fixtures/package.json", manifest("fixture", "1.0.0"));
    git.run(["add", "."]);
    git.run(["commit", "-q", "-m", "fix: a fixture"]);
    expect(plan({ packages: ["packages/**"] })).toEqual([
        {
            name: "@x/a",
            from: "0.1.0",
            to: "0.1.1",
            level: "patch",
            tag: "@x/a@0.1.1",
        },
    ]);
});
