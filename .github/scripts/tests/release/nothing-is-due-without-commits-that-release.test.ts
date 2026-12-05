import { plan } from "../../release.ts";
import { commit, root, useRepository } from "./repository.ts";

useRepository();

test("nothing is due without commits that release", () => {
    commit("style: format", "packages/a/a.ts");
    commit("test: more", "packages/b/tests/b.test.ts");
    commit("docs: the root", "README.md");
    expect(plan(root)).toEqual([]);
});
