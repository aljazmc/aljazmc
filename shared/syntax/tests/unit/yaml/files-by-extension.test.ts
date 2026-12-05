import { isYaml } from "../../../src/index.ts";

test("files by extension", () => {
    expect(isYaml("a.yml")).toBe(true);
    expect(isYaml("a/b.YAML")).toBe(true);
    expect(isYaml("a.json")).toBe(false);
});
