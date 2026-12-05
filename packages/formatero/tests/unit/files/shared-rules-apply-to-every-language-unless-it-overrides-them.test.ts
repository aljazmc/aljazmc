import { format } from "../format.ts";

test("shared rules apply to every language unless it overrides them", () => {
    expect(
        format("const { a } = b;\n", "a.ts", { bracketSpacing: false }),
    ).toBe("const {a} = b;\n");
    expect(
        format("const { a } = b;\n", "a.ts", {
            bracketSpacing: false,
            javascript: { bracketSpacing: true },
        }),
    ).toBe("const { a } = b;\n");
});
