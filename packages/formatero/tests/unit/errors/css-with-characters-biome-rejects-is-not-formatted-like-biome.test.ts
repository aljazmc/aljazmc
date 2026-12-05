import { format } from "../format.ts";

test("CSS with characters Biome rejects is not formatted, like Biome", () => {
    expect(() => format("a { color: red; }\n", "a.css")).toThrow(
        "1:4 unexpected character ` `",
    );
    expect(() => format("a {​color: red; }\n", "a.css")).toThrow(
        "1:4 unexpected character `�`",
    );
    expect(() => format("a {\fcolor: red; }\n", "a.css")).toThrow(
        "1:4 The CSS standard only allows tabs, whitespace, carriage return and line feed whitespace.",
    );
    // characters of names, and any in strings and comments, are fine
    expect(format('a {é: " "; /*   */ }\n', "a.css")).toBe(
        'a {\n    é: " "; /*   */\n}\n',
    );
});
