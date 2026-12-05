import { bump } from "../../release.ts";
import { useRepository } from "./repository.ts";

useRepository();

test("bumps like semver, a breaking change before 1.0.0 is minor", () => {
    expect(bump("0.9.6", "patch")).toBe("0.9.7");
    expect(bump("0.9.6", "minor")).toBe("0.10.0");
    expect(bump("0.9.6", "major")).toBe("0.10.0");
    expect(bump("1.2.3", "major")).toBe("2.0.0");
    expect(bump("1.2.3", "minor")).toBe("1.3.0");
});
