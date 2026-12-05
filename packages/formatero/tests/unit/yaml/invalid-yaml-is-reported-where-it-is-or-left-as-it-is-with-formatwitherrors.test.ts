import { FormatError } from "../../../src/formatero.ts";
import { yaml } from "./yaml.ts";

test("invalid YAML is reported where it is, or left as it is with formatWithErrors", () => {
    expect(() => yaml("a:\n\tb: 1\n")).toThrow(
        "2:1 Tabs are not allowed for indentation in YAML.",
    );
    expect(() => yaml("a: b: c\n")).toThrow(FormatError);
    expect(() => yaml('a: "b\n')).toThrow(/^1:4 Unterminated string/);
    expect(() => yaml("a: [b, c\n")).toThrow(/^1:4 Unterminated flow/);
    expect(() => yaml("a: 1\n- b\n")).toThrow(/^2:1 /);
    expect(() => yaml("a: &x *y\n")).toThrow(/cannot have a tag/);
    expect(yaml("a:\n\tb:  1\n", { formatWithErrors: true })).toBe(
        "a:\n\tb:  1\n",
    );
});
