import { parse } from "../../../src/arguments.ts";

test("--remote and --branch need a name", () => {
    const cases: [string[], string][] = [
        [["--remote"], "--remote"],
        [["--remote", ""], "--remote"],
        [["--branch", "--push"], "--branch"],
        [["tags", "--branch"], "--branch"],
    ];
    for (const [argv, option] of cases)
        expect(() => parse(argv)).toThrow(`${option} needs a name.`);
});
