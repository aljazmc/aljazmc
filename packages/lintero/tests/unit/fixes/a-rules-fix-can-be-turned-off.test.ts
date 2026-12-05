import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("a rule's fix can be turned off", () => {
    const lintero = new Lintero(
        settings({ style: { useConst: { level: "on", fix: "none" } } }),
    );
    expect(lintero.fix("let a = 1;\nfoo(a);\n", "a.js")).toBe(
        "let a = 1;\nfoo(a);\n",
    );
});
