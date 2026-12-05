import { FormatError } from "../../../src/formatero.ts";
import { format } from "../format.ts";

test("CSS is formatted unless disabled, errors stop it like Biome", () => {
    expect(format("a{color:red}\n", "a.css")).toBe("a {\n    color: red;\n}\n");
    expect(format("a{color:red}\n", "a.CSS", { css: { enabled: false } })).toBe(
        "a{color:red}\n",
    );
    expect(() => format("a{color:red\n", "a.css")).toThrow(FormatError);
    expect(() =>
        format("<style>a{color:red</style>\n", "a.html", {
            html: { enabled: true },
        }),
    ).toThrow(FormatError);
});
