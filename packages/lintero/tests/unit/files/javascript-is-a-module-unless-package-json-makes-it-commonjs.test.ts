import Lintero from "../../../src/lintero.ts";
import { only, settings } from "../lint.ts";

test("JavaScript is a module unless package.json makes it CommonJS", () => {
    const source = '"use strict";\nfunction foo() {\n\t"use strict";\n}\n';
    const lint = (file: string, manifest = {}) =>
        new Lintero(settings(only("suspicious/noRedundantUseStrict")), manifest)
            .lint(source, file)
            .map((d) => `${d.line}:${d.column}`);
    expect(lint("a.js")).toEqual(["1:1", "3:2"]);
    expect(lint("a.js", { type: "commonjs" })).toEqual(["3:2"]);
    expect(lint("a.mjs", { type: "commonjs" })).toEqual(["1:1", "3:2"]);
    expect(lint("a.ts", { type: "commonjs" })).toEqual(["1:1", "3:2"]);
    expect(new Lintero(settings()).fix(source, "a.js")).toBe(
        "\nfunction foo() {\n\t\n}\n",
    );
});
