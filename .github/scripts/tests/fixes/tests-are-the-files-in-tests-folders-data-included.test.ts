import { isTest } from "../../fixes.ts";
import { useRepository } from "./repository.ts";

useRepository();

test("tests are the files in tests folders, data included", () => {
    expect(isTest("packages/a/tests/unit/a.test.ts")).toBe(true);
    expect(isTest("packages/lintero/tests/biome/cases.ts")).toBe(true);
    expect(isTest(".github/scripts/tests/fixes.test.ts")).toBe(true);
    expect(isTest("packages/a/src/tests.ts")).toBe(false);
    expect(isTest("README.md")).toBe(false);
});
