import { readFileSync } from "node:fs";
import { join } from "node:path";
import { git, monorepo, root, useVersion, write } from "./version.ts";

useVersion();

test("only the top-level version is bumped, nested ones and formatting stay", () => {
    const text =
        '{\n  "name": "@x/b",\n  "config": { "version": "keep" },\n  "version":   "1.2.3",\n  "description": "has \\"version\\": \\"9\\""\n}\n';
    write("packages/b/package.json", text);
    git.run(["add", "."]);
    git.run(["commit", "-q", "-m", "fix: b"]);
    monorepo().version({ write: true });
    expect(
        readFileSync(join(root, "work/packages/b/package.json"), "utf8"),
    ).toBe(text.replace('"version":   "1.2.3"', '"version":   "1.2.4"'));
    expect(git.run(["tag", "--points-at", "HEAD"])).toBe("@x/b@1.2.4");
});
