import { growth, linear } from "../../../../tests/growth.ts";
import { imports } from "../../../../tests/sources.ts";
import Lintero from "../../src/lintero.ts";
import { settings } from "../unit/lint.ts";

test("organizing imports grows linearly with their number", async () => {
    const lintero = new Lintero(
        settings({ preset: "none", assist: { enabled: true } }),
    );
    expect(
        await growth(imports, (source) => lintero.fix(source, "a.ts"), 100),
    ).toBeLessThan(linear);
});
