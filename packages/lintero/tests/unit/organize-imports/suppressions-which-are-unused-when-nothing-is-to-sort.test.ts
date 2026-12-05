import { lint } from "../lint.ts";
import { assist } from "./organize.ts";

test("suppressions, which are unused when nothing is to sort", () => {
    const source =
        '// biome-ignore assist/source/organizeImports: kept\nimport B from "b";\nimport A from "a";\n';
    expect(lint(source, "a.ts", assist)).toEqual([]);
    expect(
        lint(
            '// lintero-ignore assist/source/organizeImports: kept\nimport A from "a";\n',
            "a.ts",
            assist,
        ),
    ).toEqual([
        "1:1 suppressions/unused Suppression comment has no effect. Remove the suppression or make sure you are suppressing the correct rule.",
    ]);
});
