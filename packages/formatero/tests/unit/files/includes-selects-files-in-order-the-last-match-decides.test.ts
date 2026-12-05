import Config from "@aljazmc/config";
import defaults from "../../../src/config.ts";
import Formatero from "../../../src/formatero.ts";

test("includes selects files in order, the last match decides", () => {
    const formatero = new Formatero(
        Config.merge(defaults.rules, {
            includes: ["src/**", "!src/generated"],
        }),
    );
    expect(formatero.formats("src/a.ts")).toBe(true);
    expect(formatero.formats("src/generated/a.ts")).toBe(false);
    expect(formatero.formats("tests/a.ts")).toBe(false);
    expect(formatero.format("let  a\n", "tests/a.ts")).toBe("let  a\n");
});
