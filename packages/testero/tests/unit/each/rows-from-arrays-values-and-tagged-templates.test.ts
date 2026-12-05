import Each from "../../../src/each.ts";

test("rows from arrays, values and tagged templates", () => {
    expect(
        Each.rows(
            [
                [1, 2],
                [3, 4],
            ],
            [],
        ),
    ).toEqual([
        [1, 2],
        [3, 4],
    ]);
    expect(Each.rows([1, 2], [])).toEqual([[1], [2]]);
    const table = (strings: TemplateStringsArray, ...values: unknown[]) =>
        Each.rows(strings, values);
    expect(table`
            a    | b
            ${1} | ${2}
            ${3} | ${4}
        `).toStrictEqual([[{ a: 1, b: 2 }], [{ a: 3, b: 4 }]]);
    expect(
        () => table`
            a    | b
            ${1} | ${2}
            ${3}
        `,
    ).toThrow("each table has 2 columns (a, b), but 3 values");
});
