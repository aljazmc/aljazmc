import { check, type Fix, fixes } from "../../fixes.ts";
import { commit, root, useRepository } from "./repository.ts";

useRepository();

test("a fix without a test, or with nothing but tests, fails the rule", () => {
    commit("fix: no test", { "packages/a/src/a.ts": "2;\n" });
    commit("fix: only a test", {
        "packages/a/tests/unit/a.test.ts": "// more\n",
    });
    const [none, only] = fixes(root, "HEAD", "2026-11-28") as [Fix, Fix];
    const run = () => false;
    expect(check(root, none, run).problem).toBe("it changes no test");
    expect(check(root, only, run).problem).toBe(
        "it changes only tests, there is nothing to undo",
    );
});
