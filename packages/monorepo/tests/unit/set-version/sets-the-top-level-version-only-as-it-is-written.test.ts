import { setVersion } from "../../../src/versions.ts";

test("sets the top-level version only, as it is written", () => {
    expect(setVersion('{"name":"a","version":"1.0.0"}', "1.0.1")).toBe(
        '{"name":"a","version":"1.0.1"}',
    );
    expect(
        setVersion(
            '{ "a": { "version": "x" }, "b": ["version"], "c": "\\"version\\":", "version" : "1.0.0" }',
            "2.0.0",
        ),
    ).toBe(
        '{ "a": { "version": "x" }, "b": ["version"], "c": "\\"version\\":", "version" : "2.0.0" }',
    );
    expect(() => setVersion('{"name":"a","x":{"version":"1"}}', "2")).toThrow(
        "The package.json has no version to set.",
    );
});
