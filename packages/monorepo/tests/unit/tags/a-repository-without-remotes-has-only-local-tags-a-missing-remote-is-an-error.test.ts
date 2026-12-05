import { join } from "node:path";
import defaults from "../../../src/config.ts";
import Monorepo from "../../../src/monorepo.ts";
import { git, monorepo, root, tagged, useTags } from "./tags.ts";

useTags();

test("a repository without remotes has only local tags, a missing remote is an error", () => {
    git.run(["remote", "add", "upstream", join(root, "origin.git")]);
    expect(() =>
        new Monorepo(join(root, "work"), {
            ...defaults.rules,
            remote: "elsewhere",
        }).tags(),
    ).toThrow(
        "There is no remote elsewhere, the remotes are origin, upstream.",
    );

    git.run(["remote", "remove", "origin"]);
    git.run(["remote", "remove", "upstream"]);
    const { moves } = monorepo().tags({ write: true });
    expect(
        moves.map(({ name, local, remote }) => ({ name, local, remote })),
    ).toEqual([
        { name: "v1", local: true, remote: false },
        { name: "v2", local: true, remote: false },
    ]);
    expect(tagged(git, "v1")).toBe(git.run(["rev-parse", "HEAD~1"]));
});
