import { stable } from "./stable.ts";

test("line comments in empty brackets get lines of their own, not hiding the bracket", () => {
    expect(stable("const f = ( // C\n) => 1;\n")).toBe(
        "const f = (\n    // C\n) => 1;\n",
    );
    expect(stable("function g( // C\n) {}\n")).toBe(
        "function g(\n    // C\n) {}\n",
    );
    expect(stable("class A {\n    m( // C\n    ) {}\n}\n")).toBe(
        "class A {\n    m(\n        // C\n    ) {}\n}\n",
    );
    expect(stable("x = <div>{ // C\n}</div>;\n", "a.tsx")).toBe(
        "x = (\n    <div>\n        {\n            // C\n        }\n    </div>\n);\n",
    );
    // block comments stay inline
    expect(stable("const f = (/* C */) => 1;\n")).toBe(
        "const f = (/* C */) => 1;\n",
    );
    expect(stable("x = <div>{/* C */}</div>;\n", "a.tsx")).toBe(
        "x = <div>{/* C */}</div>;\n",
    );
});
