import { type Fix, folders } from "../../fixes.ts";
import { useRepository } from "./repository.ts";

useRepository();

test("the folders of the tests a fix changes", () => {
    const fix: Fix = {
        hash: "",
        subject: "",
        date: "",
        tests: [
            "packages/a/tests/unit/a.test.ts",
            "packages/a/tests/e2e/b.test.ts",
            "shared/s/tests/unit/s.test.ts",
            ".github/scripts/tests/fixes.test.ts",
            "tests/root.test.ts",
        ],
        others: [],
    };
    expect(folders(fix)).toEqual([
        "packages/a",
        "shared/s",
        ".github/scripts",
        ".",
    ]);
});
