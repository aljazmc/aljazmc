import { formatFiles } from "../../../src/files.ts";
import { FormatError } from "../../../src/formatero.ts";
import { format } from "../format.ts";

test("a comment that would be lost in an HTML script fails the file, not the run", () => {
    const html = { html: { enabled: true } };
    expect(() =>
        format(
            "<script>\nfunction f() { return new /* C */.target; }\n</script>\n",
            "a.html",
            html,
        ),
    ).toThrow(FormatError);
    const log: string[] = [];
    const saved: string[] = [];
    const passed = formatFiles(
        [
            { file: "a.js", path: "/a.js", text: "let  a\n" },
            { file: "b.js", path: "/b.js", text: "b\n" },
            { file: "c.js", path: "/c.js", text: "let  c\n" },
        ],
        (text, file) => {
            if (file === "b.js") throw new TypeError("a bug");
            return format(text, file);
        },
        {
            write: true,
            log: (line) => log.push(line),
            save: (path) => saved.push(path),
        },
    );
    expect(passed).toBe(false);
    expect(saved).toEqual(["/a.js", "/c.js"]);
    expect(log[0]).toBe("formatted: a.js");
    expect(log[1]).toMatch(
        /^error: b\.js: formatero failed, please report it: TypeError: a bug/,
    );
    expect(log[2]).toBe("formatted: c.js");
});
