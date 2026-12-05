import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("safe fixes apply with write, unsafe ones only when asked", () => {
    const lintero = new Lintero(settings());
    const source = "let a = 1;\nif (a == 2) debugger;\n";
    expect(lintero.fix(source, "a.js")).toBe(
        "const a = 1;\nif (a == 2) debugger;\n",
    );
    expect(lintero.fix(source, "a.js", true)).toBe(
        "const a = 1;\nif (a === 2) {}\n",
    );
});
