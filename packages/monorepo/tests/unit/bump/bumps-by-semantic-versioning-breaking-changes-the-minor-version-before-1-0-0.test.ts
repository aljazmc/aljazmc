import { bump } from "../../../src/versions.ts";

test("bumps by semantic versioning, breaking changes the minor version before 1.0.0", () => {
    expect(bump("1.2.3", "patch")).toBe("1.2.4");
    expect(bump("1.2.3", "minor")).toBe("1.3.0");
    expect(bump("1.2.3", "major")).toBe("2.0.0");
    expect(bump("0.2.3", "major")).toBe("0.3.0");
    expect(bump("0.0.1", "patch")).toBe("0.0.2");
    // prereleases and build metadata end with the release
    expect(bump("1.2.3-beta.1+build", "patch")).toBe("1.2.4");
});
