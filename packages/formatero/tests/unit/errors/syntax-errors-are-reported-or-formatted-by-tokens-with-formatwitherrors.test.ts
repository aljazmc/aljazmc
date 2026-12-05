import { FormatError } from "../../../src/formatero.ts";
import { format } from "../format.ts";

test("syntax errors are reported, or formatted by tokens with formatWithErrors", () => {
    expect(() => format("const = ;\n")).toThrow(FormatError);
    expect(() => format("a;\nconst = ;\n")).toThrow(/^2:7 /);
    expect(
        format("let  a =  'b'\nconst = ;\n", "a.ts", {
            formatWithErrors: true,
        }),
    ).toBe('let  a =  "b";\nconst = ;\n');
});
