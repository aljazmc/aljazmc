import Format from "../../../../src/expect/format.ts";

test("diffs mark expected and received lines", () => {
    expect(Format.diff({ a: 1, b: 2 }, { a: 1, b: 3 })).toBe(
        '- Expected\n+ Received\n\n  {\n    "a": 1,\n-   "b": 2,\n+   "b": 3,\n  }',
    );
});
