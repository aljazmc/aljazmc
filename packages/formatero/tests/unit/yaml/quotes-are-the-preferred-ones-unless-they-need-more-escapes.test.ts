import { yaml } from "./yaml.ts";

test("quotes are the preferred ones unless they need more escapes", () => {
    const single = { yaml: { quoteStyle: "single" } };
    expect(yaml('a: "x"\nb: "it\'s"\nc: "\\t"\n', single)).toBe(
        'a: \'x\'\nb: "it\'s"\nc: "\\t"\n',
    );
    expect(yaml("a: 'x'\nb: 'say \"hi\"'\nc: 'C:\\a'\n")).toBe(
        "a: \"x\"\nb: 'say \"hi\"'\nc: 'C:\\a'\n",
    );
});
