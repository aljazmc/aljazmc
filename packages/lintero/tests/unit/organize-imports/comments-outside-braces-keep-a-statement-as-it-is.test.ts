import { organize } from "./organize.ts";

test("comments outside braces keep a statement as it is", () => {
    const source = 'import /* d */ D, { b, a } from "x";\n';
    expect(organize(source)).toBe(source);
});
