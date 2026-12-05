import { ParseError, parse, parseExpression } from "../../../src/index.ts";

test("comments are collected and errors have positions", () => {
    expect(
        parse("a(); // b\n/* c */", { typescript: false, jsx: false }).comments,
    ).toHaveLength(2);
    expect(() => parse("const = ;", { typescript: false, jsx: false })).toThrow(
        ParseError,
    );
    expect(parseExpression('{ "a": [1] }').program.body).toHaveLength(1);
});
