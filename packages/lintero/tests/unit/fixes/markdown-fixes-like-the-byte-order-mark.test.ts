import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("Markdown fixes, like the byte order mark", () => {
    const rules = (bom: string) => ({
        preset: "none",
        nursery: {
            useConsistentUnicodeBom: { level: "on", options: { bom } },
        },
    });
    const fix = (source: string, bom: string) =>
        new Lintero(settings(rules(bom))).fix(source, "a.md");
    expect(fix("\uFEFF# A\n", "never")).toBe("# A\n");
    expect(fix("# A\n", "always")).toBe("\uFEFF# A\n");
    expect(fix("# A\n", "never")).toBe("# A\n");
});
