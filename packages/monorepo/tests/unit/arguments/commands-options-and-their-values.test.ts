import { parse } from "../../../src/arguments.ts";

test("commands, options and their values", () => {
    expect(parse([])).toEqual({
        command: undefined,
        write: false,
        push: false,
        dryRun: false,
        rules: {},
        help: false,
        wrong: false,
    });
    expect(
        parse([
            "version",
            "--push",
            "--dry-run",
            "--remote",
            "up",
            "--branch",
            "main",
        ]),
    ).toMatchObject({
        command: "version",
        push: true,
        dryRun: true,
        rules: { remote: "up", branch: "main" },
    });
    expect(parse(["--write"])).toMatchObject({
        command: undefined,
        write: true,
    });
    expect(parse(["-h"])).toMatchObject({ help: true, wrong: false });
    expect(parse(["tags", "--help"])).toMatchObject({
        command: "tags",
        help: true,
        wrong: false,
    });
    expect(parse(["nope"])).toMatchObject({ help: true, wrong: true });
    expect(() => parse(["--nope"])).toThrow("Unknown option --nope.");
});
