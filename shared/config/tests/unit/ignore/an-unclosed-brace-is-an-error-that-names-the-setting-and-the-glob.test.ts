import Ignore from "../../../src/ignore.ts";
import Includes from "../../../src/includes.ts";

test("an unclosed brace is an error that names the setting and the glob", () => {
    expect(() => new Ignore(["{a,b"])).toThrow(
        'Invalid ignore "{a,b": a { is not closed by a }.',
    );
    expect(() => new Includes(["src/{a,b"], "testMatch")).toThrow(
        'Invalid testMatch "src/{a,b": a { is not closed by a }.',
    );
    expect(() => new Includes(["src/{a,b}"])).not.toThrow();
    // a } without a { is a character like any other
    expect(new Ignore(["a}"]).matches("a}")).toBe(true);
});
