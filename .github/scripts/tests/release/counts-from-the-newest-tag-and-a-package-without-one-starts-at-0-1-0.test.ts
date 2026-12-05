import { plan } from "../../release.ts";
import { commit, manifest, root, tag, useRepository } from "./repository.ts";

useRepository();

test("counts from the newest tag, and a package without one starts at 0.1.0", () => {
    commit("fix: a", "packages/a/src/a.ts");
    tag("@x/a@0.9.1");
    tag("@x/a@0.10.0-beta.1");
    commit("fix: a again", "packages/a/src/a.ts");
    manifest("packages/c", "@x/c");
    commit("feat: c", "packages/c/src/c.ts");
    const due = plan(root);
    expect(due.map(({ tag }) => tag)).toEqual(["@x/a@0.9.2", "@x/c@0.1.0"]);
    expect(due[1]?.from).toBeUndefined();
});
