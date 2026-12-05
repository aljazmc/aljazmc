import { stable } from "./stable.ts";

test("line comments before bodies, catch clauses and values move like Biome moves them", () => {
    expect(
        stable(
            "interface A // C\n{\n    a: string;\n}\nfunction f(): number // D\n{\n    return 1;\n}\n",
        ),
    ).toBe(
        "interface A {\n    // C\n    a: string;\n}\nfunction f(): number {\n    // D\n    return 1;\n}\n",
    );
    expect(
        stable(
            "interface VirtualFileSystem\n    extends // Synchronous API\n        Pick<A, B> {}\n",
        ),
    ).toBe(
        "interface VirtualFileSystem // Synchronous API\n    extends Pick<A, B> {}\n",
    );
    expect(stable("try {\n    a();\n} // C\ncatch {\n    b();\n}\n")).toBe(
        "try {\n    a();\n} catch {\n    // C\n    b();\n}\n",
    );
    expect(
        stable(
            'const file = // C\n    long === "." ? "package.json" : `${root}/package.json/and/more/text/here`;\n',
        ),
    ).toBe(
        'const file =\n    // C\n    long === "." ? "package.json" : `${root}/package.json/and/more/text/here`;\n',
    );
});
