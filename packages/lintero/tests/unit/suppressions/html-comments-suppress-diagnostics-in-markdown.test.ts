import { lint } from "../lint.ts";

test("HTML comments suppress diagnostics in Markdown", () => {
    const rules = { nursery: { useConsistentHeadingLevel: "on" } };
    expect(
        lint(
            "# A\n\n<!-- biome-ignore lint/nursery/useConsistentHeadingLevel: on purpose -->\n### C\n\nText <!-- lintero-ignore lint/nursery: inline --> more\n#### D\n\n<!-- biome-ignore lint/style/useConst: other -->\n\n###### F\n\n<!-- biome-ignore lint/foo -->\n",
            "a.md",
            rules,
        ),
    ).toEqual([
        "9:1 suppressions/unused Suppression comment has no effect. Remove the suppression or make sure you are suppressing the correct rule.",
        "11:1 lint/nursery/useConsistentHeadingLevel This heading skipped a level.",
        '13:19 suppressions/parse Failed to parse category "lint/foo". Example of suppression: // lintero-ignore lint: reason',
    ]);
});
