import { commit, plan, useVersion } from "./version.ts";

useVersion();

test("the root package has the changes outside of the packages, with a plain tag", () => {
    commit(".github/workflows/cicd.yml", "fix: workflow");
    commit("packages/b/README.md", "style: b");
    expect(plan()).toEqual([
        {
            name: "root",
            from: "1.0.0",
            to: "1.0.1",
            level: "patch",
            tag: "v1.0.1",
        },
    ]);
    expect(plan({ packages: ["packages/*"] })).toEqual([]);
});
