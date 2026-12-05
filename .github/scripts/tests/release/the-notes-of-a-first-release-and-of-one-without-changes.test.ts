import { notes } from "../../release.ts";
import { root, tag, useRepository } from "./repository.ts";

useRepository();

test("the notes of a first release, and of one without changes", () => {
    expect(notes(root, "@x/b@1.2.0")).toContain("- start (");
    tag("@x/b@1.2.1");
    expect(notes(root, "@x/b@1.2.1")).toContain(
        "No changes since the version before.",
    );
    expect(() => notes(root, "@x/nope@1.0.0")).toThrow(
        "No package is named @x/nope.",
    );
});
