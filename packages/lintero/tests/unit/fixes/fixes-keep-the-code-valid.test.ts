import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("fixes keep the code valid", () => {
    const lintero = new Lintero(settings());
    expect(
        lintero.fix('import { foo as foo } from "fs";\nfoo();\n', "a.js", true),
    ).toBe('import { foo } from "node:fs";\nfoo();\n');
    expect(lintero.fix("const x = !!a ? 1 : 2;\n", "a.js")).toBe(
        "const x = a ? 1 : 2;\n",
    );
    expect(lintero.fix('a["b"] = c?.["d"] + e[ "f" ];\n', "a.js", true)).toBe(
        "a.b = c?.d + e.f;\n",
    );
});
