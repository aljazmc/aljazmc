import { organize } from "./organize.ts";

test("comments of merged imports are kept, which Biome drops", () => {
    expect(
        organize(
            'import { b } from "x"; // b\n// a\nimport { a } from "x"; // after a\n',
        ),
    ).toBe('// a\nimport { a, b } from "x"; // b // after a\n');
});
