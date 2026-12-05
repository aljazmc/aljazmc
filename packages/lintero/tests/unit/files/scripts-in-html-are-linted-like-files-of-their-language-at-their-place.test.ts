import Lintero from "../../../src/lintero.ts";
import { lint, settings } from "../lint.ts";

test("scripts in HTML are linted like files of their language, at their place", () => {
    const source =
        '<div>\n<script>\nvar a = 1;\ndebugger;\n</script>\n<script type="module">\nimport b from "b";\nconst c = 1;\nfunction d() {}\n</script>\n<script type="application/json">{"e": 1, "e": 2}</script>\n<script type="text/template"><a onclick="x"></a></script>\n<!-- biome-ignore lint/suspicious/noDebugger: test -->\n<script>debugger;</script>\n<script>\n// biome-ignore lint/suspicious/noDebugger: test\ndebugger;\n</script>\n</div>\n';
    // the top level imports and variables of module scripts may be used by the page
    expect(lint(source, "a.html")).toEqual([
        "3:5 lint/correctness/noUnusedVariables This variable a is unused.",
        "4:1 lint/suspicious/noDebugger This is an unexpected use of the debugger statement.",
        "9:10 lint/correctness/noUnusedVariables This function d is unused.",
        "11:34 lint/suspicious/noDuplicateObjectKeys The key e was already declared.",
    ]);
    const fixed = new Lintero(settings()).fix(
        "<script>\ndebugger;\nlet  x = 1;\nconsole.log(x);\n</script>\n",
        "a.html",
    );
    // removing the debugger statement is unsafe
    expect(fixed).toBe(
        "<script>\ndebugger;\nconst  x = 1;\nconsole.log(x);\n</script>\n",
    );
});
