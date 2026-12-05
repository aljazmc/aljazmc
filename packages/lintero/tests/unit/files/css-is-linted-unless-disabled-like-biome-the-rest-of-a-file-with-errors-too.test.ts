import { lint } from "../lint.ts";

test("CSS is linted unless disabled, like Biome the rest of a file with errors too", () => {
    const source = "a { color: red; color: blue; }\nb { color: }\n";
    // the declaration with an error is skipped, the block is not empty
    expect(lint(source, "a.css")).toEqual([
        "1:17 lint/suspicious/noDuplicateProperties Duplicate properties can lead to unexpected behavior and may override previous declarations unintentionally.",
        expect.stringMatching(/^2:11 parse /),
    ]);
    expect(lint(source, "a.css", { css: { enabled: false } })).toEqual([]);
    // styles in HTML are linted as CSS, style attributes not
    expect(
        lint(
            '<html lang="en"><head><style>\na { color: red; color: blue; }\n</style></head><body><p style="color: red; color: blue">x</p></body></html>\n',
            "a.html",
        ),
    ).toEqual([
        "2:17 lint/suspicious/noDuplicateProperties Duplicate properties can lead to unexpected behavior and may override previous declarations unintentionally.",
    ]);
    // suppression comments work in CSS comments too
    expect(
        lint(
            "a {\n  /* biome-ignore lint/suspicious/noDuplicateProperties: on purpose */\n  color: red; color: blue;\n}\n",
            "a.css",
        ),
    ).toEqual([]);
});
