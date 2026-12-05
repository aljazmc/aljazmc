import { format } from "../format.ts";

test("enabled turns formatting off, for all or one language", () => {
    const messy = "let  a =  1\n";
    expect(format(messy, "a.ts", { enabled: false })).toBe(messy);
    expect(format(messy, "a.ts", { javascript: { enabled: false } })).toBe(
        messy,
    );
    expect(format('{"a":1}', "a.json", { json: { enabled: false } })).toBe(
        '{"a":1}',
    );
    expect(format(messy, "a.ts", { json: { enabled: false } })).toBe(
        "let a = 1;\n",
    );
    expect(format("* a\n", "a.md", { markdown: { enabled: false } })).toBe(
        "* a\n",
    );
    expect(format("* a\n", "README.markdown")).toBe("- a\n");
});
