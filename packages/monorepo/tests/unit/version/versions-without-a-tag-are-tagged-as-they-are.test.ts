import { git, manifest, plan, useVersion, write } from "./version.ts";

useVersion();

test("versions without a tag are tagged as they are", () => {
    write("packages/b/package.json", manifest("@x/b", "1.3.0"));
    git.run(["commit", "-q", "-am", "feat: b 1.3.0"]);
    expect(plan()).toEqual([
        {
            name: "@x/b",
            from: "1.3.0",
            to: "1.3.0",
            level: undefined,
            tag: "@x/b@1.3.0",
        },
    ]);
});
