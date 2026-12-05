import { git, monorepo, origin, tagged, useTags } from "./tags.ts";

useTags();

test("finds tags left on replaced commits and where they belong", () => {
    const { moves } = monorepo().tags();
    expect(moves).toEqual([
        {
            name: "v1",
            from: tagged(git, "v1"),
            to: git.run(["rev-parse", "HEAD~1"]),
            known: true,
            local: true,
            remote: true,
        },
        {
            name: "v2",
            from: tagged(git, "v2"),
            to: git.run(["rev-parse", "HEAD"]),
            known: true,
            local: true,
            remote: true,
        },
    ]);
    // checking changes nothing
    expect(tagged(origin, "v1")).toBe(moves[0]?.from);
});
