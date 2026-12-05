import { check, type Fix, fixes } from "../../fixes.ts";
import { commit, root, useRepository } from "./repository.ts";

useRepository();

test("tests that pass without the fix fail the rule", () => {
    commit("fix: a is 2", {
        "packages/a/src/a.ts": "export const a = 2;\n",
        "packages/a/tests/unit/a.test.ts": "// passes anyway\n",
    });
    const [fix] = fixes(root, "HEAD", "2026-11-28") as [Fix];
    expect(check(root, fix, () => true).problem).toBe(
        "its tests pass without it, so none of them fails before it",
    );
});
