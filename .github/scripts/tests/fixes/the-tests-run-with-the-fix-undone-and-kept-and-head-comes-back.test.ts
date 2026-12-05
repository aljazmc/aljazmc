import { check, type Fix, fixes } from "../../fixes.ts";
import { commit, git, read, root, useRepository } from "./repository.ts";

useRepository();

test("the tests run with the fix undone and kept, and HEAD comes back", () => {
    commit("fix: a is 2, in a new file too", {
        "packages/a/src/a.ts": "export const a = 2;\n",
        "packages/a/src/new.ts": "export const b = 1;\n",
        "packages/a/tests/unit/a.test.ts": "// expects 2\n",
    });
    commit("feat: later", { "packages/a/src/later.ts": "1;\n" });
    const head = git("rev-parse", "HEAD");
    const [fix] = fixes(root, "HEAD", "2026-11-28") as [Fix];
    const seen: Record<string, string | undefined> = {};
    const checked = check(root, fix, (dirs) => {
        expect(dirs).toEqual(["packages/a"]);
        seen.source = read("packages/a/src/a.ts");
        seen.added = read("packages/a/src/new.ts");
        seen.test = read("packages/a/tests/unit/a.test.ts");
        seen.later = read("packages/a/src/later.ts");
        return false;
    });
    // without the fix, with its test, at the commit of the fix
    expect(seen).toEqual({
        source: "export const a = 1;\n",
        added: undefined,
        test: "// expects 2\n",
        later: undefined,
    });
    expect(checked.problem).toBeUndefined();
    expect(git("rev-parse", "HEAD")).toBe(head);
    expect(git("status", "--porcelain")).toBe("");
    expect(read("packages/a/src/a.ts")).toBe("export const a = 2;\n");
});
