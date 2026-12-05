import { parse } from "../../../src/index.ts";

test("the parser accepts modern syntax", () => {
    const source =
        "@decorator class A<const T> { static { } accessor #x = 1n; }\nusing r = get();\nconst t = obj?.a?.[b]?.(c) satisfies T;";
    expect(
        parse(source, { typescript: true, jsx: false }).program.body,
    ).toHaveLength(3);
});
