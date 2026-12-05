import { fixes } from "../../fixes.ts";
import { commit, root, useRepository } from "./repository.ts";

useRepository();

test("the fixes since the date, the oldest first, with their tests apart", () => {
    commit(
        "fix: before the date",
        { "packages/a/src/a.ts": "export const a = 2;\n" },
        "2026-11-27T10:00:00Z",
    );
    const first = commit("fix(a): with a test", {
        "packages/a/src/a.ts": "export const a = 3;\n",
        "packages/a/tests/unit/a.test.ts": "// a, 3\n",
    });
    commit("feat: not a fix", { "packages/a/src/b.ts": "1;\n" });
    commit("docs: fix a typo", { "README.md": "x\n" });
    const second = commit("fix!: without a test", {
        "packages/a/src/a.ts": "export const a = 4;\n",
    });
    expect(fixes(root, "HEAD", "2026-11-28")).toEqual([
        {
            hash: first,
            subject: "fix(a): with a test",
            date: "2026-11-29",
            tests: ["packages/a/tests/unit/a.test.ts"],
            others: ["packages/a/src/a.ts"],
        },
        {
            hash: second,
            subject: "fix!: without a test",
            date: "2026-11-29",
            tests: [],
            others: ["packages/a/src/a.ts"],
        },
    ]);
    expect(fixes(root, `${first}..HEAD`, "2026-11-28")).toHaveLength(1);
});
