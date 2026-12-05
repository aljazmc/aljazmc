import { stable } from "./stable.ts";

test("comments before the semicolon of break and continue are kept", () => {
    expect(
        stable("for (;;) {\n    continue /* C */;\n    break /* D */;\n}\n"),
    ).toBe("for (;;) {\n    continue /* C */;\n    break /* D */;\n}\n");
    expect(stable("a: for (;;) {\n    continue a // C\n    ;\n}\n")).toBe(
        "a: for (;;) {\n    continue a; // C\n}\n",
    );
});
