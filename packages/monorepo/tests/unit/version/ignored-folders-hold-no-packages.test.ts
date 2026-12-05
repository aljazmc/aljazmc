import { git, manifest, plan, useVersion, write } from "./version.ts";

useVersion();

test("ignored folders hold no packages", () => {
    write("vendor/v/package.json", manifest("@x/v", "1.0.0"));
    git.run(["add", "."]);
    git.run(["commit", "-q", "-m", "feat: vendor"]);
    // the untagged versions of the packages found are tagged
    const names = (ignore?: string[]) =>
        plan({ packages: ["*/*"] }, ignore).map(({ name }) => name);
    // node_modules is ignored by default
    expect(names()).toEqual(["@x/shared", "@x/v"]);
    expect(names([".git", "node_modules", "vendor"])).toEqual(["@x/shared"]);
});
