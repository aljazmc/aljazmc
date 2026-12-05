import { check, type Fix, fixes } from "../../fixes.ts";
import { commit, git, root, useRepository } from "./repository.ts";

useRepository();

test("a branch checked out stays checked out, HEAD is not left detached", () => {
    commit("fix: a is 2", {
        "packages/a/src/a.ts": "export const a = 2;\n",
        "packages/a/tests/unit/a.test.ts": "// expects 2\n",
    });
    const [fix] = fixes(root, "HEAD", "2026-11-28") as [Fix];
    check(root, fix, () => false);
    // a commit made next goes on the branch
    expect(git("symbolic-ref", "--short", "HEAD")).toBe("main");
});
