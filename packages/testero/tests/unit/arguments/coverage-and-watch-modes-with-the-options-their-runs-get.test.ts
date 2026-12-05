import Arguments from "../../../src/arguments.ts";

test("coverage, and watch modes with the options their runs get", () => {
    expect(new Arguments(["--coverage"]).rules).toEqual({
        collectCoverage: true,
    });
    expect(new Arguments(["--collectCoverage"]).rules).toEqual({
        collectCoverage: true,
    });
    expect(new Arguments([]).watch).toBeUndefined();
    expect(new Arguments(["--watch"]).watch).toBe("related");
    expect(new Arguments(["--watch", "--watchAll"]).watch).toBe("all");
    expect(new Arguments(["--watchAll", "--watch"]).watch).toBe("all");

    const args = new Arguments([
        "unit",
        "--watch",
        "-t",
        "adds",
        "--bail",
        "--testTimeout=50",
        "--coverage",
    ]);
    expect(args.patterns).toEqual(["unit"]);
    expect(args.flags).toEqual([
        "-t",
        "adds",
        "--bail",
        "--testTimeout=50",
        "--coverage",
    ]);
});
