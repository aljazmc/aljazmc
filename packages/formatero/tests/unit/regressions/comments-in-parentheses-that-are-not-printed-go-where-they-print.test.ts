import { stable } from "./stable.ts";

test("comments in parentheses that are not printed go where they print", () => {
    expect(
        stable("x = ((0x30/* 0 */ <= c) && (c <= 0x39/* 9 */)) || d;\n"),
    ).toBe("x = (0x30 /* 0 */ <= c && c <= 0x39) /* 9 */ || d;\n");
    expect(stable("x = a && (( // empty\n b && c) || d);\n")).toBe(
        "x =\n    a && // empty\n    ((b && c) || d);\n",
    );
    // comments on lines of their own stay
    expect(
        stable(
            "f = (p) => !(\n    /* start */\n    (a > b)\n    /* stop */\n);\n",
        ),
    ).toBe(
        "f = (p) =>\n    !(\n        /* start */\n        (a > b)\n        /* stop */\n    );\n",
    );
});
