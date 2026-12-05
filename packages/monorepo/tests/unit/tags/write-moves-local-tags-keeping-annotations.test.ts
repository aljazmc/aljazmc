import { git, monorepo, tagged, useTags } from "./tags.ts";

useTags();

test("write moves local tags, keeping annotations", () => {
    monorepo().tags({ write: true });
    expect(tagged(git, "v1")).toBe(git.run(["rev-parse", "HEAD~1"]));
    expect(tagged(git, "v2")).toBe(git.run(["rev-parse", "HEAD"]));
    expect(git.run(["cat-file", "-t", "v2"])).toBe("tag");
    expect(git.run(["tag", "-l", "--format=%(contents)", "v2"])).toBe(
        "release 2\n\nnotes",
    );
    expect(git.run(["tag", "-l", "--format=%(taggerdate:unix)", "v2"])).toBe(
        "1700000500",
    );

    // the remote still needs the push
    const { moves } = monorepo().tags();
    expect(
        moves.map(({ name, local, remote }) => ({ name, local, remote })),
    ).toEqual([
        { name: "v1", local: false, remote: true },
        { name: "v2", local: false, remote: true },
    ]);
});
