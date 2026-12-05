import { format } from "../format.ts";

test("lineEnding and trailingNewline", () => {
    expect(format("a();\nb();\n\n\n", "a.ts", { lineEnding: "crlf" })).toBe(
        "a();\r\nb();\r\n",
    );
    expect(format("a();\n", "a.ts", { trailingNewline: false })).toBe("a();");
});
