import { stable } from "./stable.ts";

test("comments in unions, module names and mapped types stay where they are", () => {
    expect(stable('type T =\n    | "a"\n    // B\n    | "b";\n')).toBe(
        'type T =\n    | "a"\n    // B\n    | "b";\n',
    );
    expect(stable('import {\n    a,\n    // b,\n} from "x";\n')).toBe(
        'import {\n    a,\n    // b,\n} from "x";\n',
    );
    expect(stable('import { // C\n} from "x";\n')).toBe(
        'import {\n    // C\n} from "x";\n',
    );
    expect(
        stable(
            "type A = {\n    // before the key\n    [K in keyof T]:\n        // before the type\n        T[K];\n};\n",
        ),
    ).toBe(
        "type A = {\n    // before the key\n    [K in keyof T]: // before the type\n    T[K];\n};\n",
    );
    expect(stable("type B = { /* c */ [K in keyof T]: T[K] };\n")).toBe(
        "type B = { /* c */ [K in keyof T]: T[K] };\n",
    );
});
