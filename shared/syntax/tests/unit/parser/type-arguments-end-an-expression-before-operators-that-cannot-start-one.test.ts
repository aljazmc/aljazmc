import { parse } from "../../../src/index.ts";

test("type arguments end an expression before operators that cannot start one", () => {
    const types = (source: string) =>
        parse(source, { typescript: true, jsx: false }).program.body.map(
            (statement) =>
                statement.type === "ExpressionStatement" &&
                statement.expression.type === "BinaryExpression"
                    ? statement.expression.left.type
                    : undefined,
        );
    expect(types("a<T> * b;\na<T> === b;\na<T> / b;\na<T> <= b;\n")).toEqual(
        Array(4).fill("TSInstantiationExpression"),
    );
    expect(types("a < T > +b;\na < T > -b;\n")).toEqual([
        "BinaryExpression",
        "BinaryExpression",
    ]);
});
