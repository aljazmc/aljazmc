import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
    commit,
    git,
    manifest,
    monorepo,
    plan,
    root,
    useVersion,
    version,
} from "./version.ts";

useVersion();

test("write commits and tags each version on its own", () => {
    commit("packages/a/src.ts", "fix: a");
    commit("packages/b/src.ts", "feat: b");
    const head = git.run(["rev-parse", "HEAD"]);
    monorepo().version({ write: true });

    expect(version("packages/a/package.json")).toBe("0.1.1");
    expect(version("packages/b/package.json")).toBe("1.3.0");
    expect(
        readFileSync(join(root, "work/packages/b/package.json"), "utf8"),
    ).toBe(manifest("@x/b", "1.3.0"));
    expect(
        git.run(["log", "--format=%s", `${head}..HEAD`]).split("\n"),
    ).toEqual([
        "version: update @x/b to v1.3.0",
        "version: update @x/a to v0.1.1",
    ]);
    expect(git.run(["rev-parse", "@x/b@1.3.0^{commit}"])).toBe(
        git.run(["rev-parse", "HEAD"]),
    );
    expect(git.run(["rev-parse", "@x/a@0.1.1^{commit}"])).toBe(
        git.run(["rev-parse", "HEAD~1"]),
    );
    expect(git.run(["cat-file", "-t", "@x/a@0.1.1"])).toBe("tag");
    // the version commits release nothing again
    expect(plan()).toEqual([]);
});
