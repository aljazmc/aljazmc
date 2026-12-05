import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("the recommended preset is the default, nursery and domain rules are not in it", () => {
    const names = new Lintero(settings()).active.map(({ rule }) => rule.name);
    expect(names).toContain("noDebugger");
    expect(names).not.toContain("noFocusedTests");
    expect(new Lintero(settings({ preset: "none" })).active).toHaveLength(0);
    expect(new Lintero(settings({ recommended: false })).active).toHaveLength(
        0,
    );
});
