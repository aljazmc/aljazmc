import Lintero from "../../../src/lintero.ts";
import { lint, settings } from "../lint.ts";

test("groups and rules take a level or a configuration with options", () => {
    expect(lint("debugger;", "a.js", { suspicious: "off" })).toEqual([]);
    expect(lint("debugger;", "a.js", { suspicious: "warn" })).toEqual([
        "1:1 lint/suspicious/noDebugger This is an unexpected use of the debugger statement.",
    ]);
    const lintero = new Lintero(
        settings({
            suspicious: {
                noDebugger: "info",
                noDoubleEquals: {
                    level: "on",
                    options: { ignoreNull: false },
                },
            },
        }),
    );
    expect(lintero.lint("debugger;", "a.js")[0]?.severity).toBe("info");
    expect(lintero.lint("a == null;", "a.js")).toHaveLength(1);
});
