import { git, plan, useVersion, write } from "./version.ts";

useVersion();

test("package.json files that are not JSON are skipped, unless they would be versioned", () => {
    write("packages/a/tests/fixtures/package.json", "{ not json\n");
    git.run(["add", "."]);
    git.run(["commit", "-q", "-m", "test: a fixture"]);
    expect(plan()).toEqual([]);

    write("packages/d/package.json", "{ not json\n");
    expect(() => plan()).toThrow(/^packages\/d\/package\.json: /);
});
