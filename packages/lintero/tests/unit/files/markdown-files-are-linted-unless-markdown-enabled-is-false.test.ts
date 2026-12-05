import Lintero from "../../../src/lintero.ts";
import { lint, settings } from "../lint.ts";

test("Markdown files are linted unless markdown.enabled is false", () => {
    const rules = {
        suspicious: { noEmptySource: "on" },
        nursery: { useTopLevelHeading: "on" },
    };
    expect(new Lintero(settings()).lints("README.md")).toBe(true);
    expect(lint("", "a.md", rules)).toEqual([
        "1:1 lint/suspicious/noEmptySource An empty source is not allowed.",
    ]);
    expect(lint("text\n", "a.markdown", rules)).toEqual([
        "1:1 lint/nursery/useTopLevelHeading Missing top-level heading.",
    ]);
    const disabled = { ...rules, markdown: { enabled: false } };
    expect(new Lintero(settings(disabled)).lints("a.md")).toBe(false);
    expect(lint("text\n", "a.md", disabled)).toEqual([]);
    // JavaScript rules do not run on Markdown, nor Markdown rules on JavaScript
    expect(lint("debugger;\n", "a.md")).toEqual([]);
    expect(lint("", "a.js", { nursery: { useTopLevelHeading: "on" } })).toEqual(
        [],
    );
});
