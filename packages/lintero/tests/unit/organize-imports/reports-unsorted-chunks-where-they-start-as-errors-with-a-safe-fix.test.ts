import Lintero from "../../../src/lintero.ts";
import { lint, settings } from "../lint.ts";
import { assist } from "./organize.ts";

test("reports unsorted chunks where they start, as errors with a safe fix", () => {
    expect(
        lint(
            'foo();\n\nimport B from "b";\nimport A from "a";\n',
            "a.ts",
            assist,
        ),
    ).toEqual(["3:1 assist/source/organizeImports Sort these imports."]);
    expect(
        lint('export * from "b";\nexport * from "a";\n', "a.ts", assist),
    ).toEqual(["1:1 assist/source/organizeImports Sort these exports."]);
    const [diagnostic] = new Lintero(settings(assist)).lint(
        'import B from "b";\nimport A from "a";\n',
        "a.ts",
    );
    expect(diagnostic?.severity).toBe("error");
    expect(diagnostic?.fix?.kind).toBe("safe");
});
