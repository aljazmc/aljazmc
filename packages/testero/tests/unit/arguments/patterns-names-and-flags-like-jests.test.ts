import Arguments from "../../../src/arguments.ts";

test("patterns, names and flags like Jest's", () => {
    const args = new Arguments([
        "unit",
        "-t",
        "adds",
        "--bail",
        "--testTimeout=50",
    ]);
    expect(args.patterns).toEqual(["unit"]);
    expect(args.namePattern).toEqual(/adds/);
    expect(args.rules).toEqual({ bail: true, testTimeout: 50 });
    expect(() => new Arguments(["--nope"])).toThrow("Unknown option --nope.");
    for (const timeout of ["abc", "", "0", "-5", "Infinity", "1e10"])
        expect(() => new Arguments([`--testTimeout=${timeout}`])).toThrow(
            `--testTimeout needs a positive number of milliseconds, not "${timeout}".`,
        );
    expect(new Arguments(["--testTimeout", "2.5"]).rules).toEqual({
        testTimeout: 2.5,
    });
});
