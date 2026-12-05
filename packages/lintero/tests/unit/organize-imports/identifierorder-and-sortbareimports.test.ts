import { organize } from "./organize.ts";

test("identifierOrder and sortBareImports", () => {
    const options = (options: object) => ({
        preset: "none",
        assist: {
            enabled: true,
            actions: {
                source: {
                    organizeImports: { level: "on", options },
                },
            },
        },
    });
    expect(
        organize(
            'import { a10, a9, B, a } from "x";\n',
            options({ identifierOrder: "lexicographic" }),
        ),
    ).toBe('import { B, a, a10, a9 } from "x";\n');
    expect(
        organize(
            'import "b";\nimport A from "a";\n',
            options({ sortBareImports: true }),
        ),
    ).toBe('import A from "a";\nimport "b";\n');
    expect(organize('import "b";\nimport A from "a";\n')).toBe(
        'import "b";\nimport A from "a";\n',
    );
});
