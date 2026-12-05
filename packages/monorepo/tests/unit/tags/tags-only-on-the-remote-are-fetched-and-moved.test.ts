import { git, monorepo, origin, tagged, useTags } from "./tags.ts";

useTags();

test("tags only on the remote are fetched and moved", () => {
    git.run(["tag", "-d", "v2"]);
    const { moves } = monorepo().tags({ push: true });
    expect(moves.map(({ name, local }) => ({ name, local }))).toEqual([
        { name: "v1", local: true },
        { name: "v2", local: true },
    ]);
    expect(tagged(git, "v2")).toBe(git.run(["rev-parse", "HEAD"]));
    expect(git.run(["cat-file", "-t", "v2"])).toBe("tag");
    expect(tagged(origin, "v2")).toBe(git.run(["rev-parse", "HEAD"]));
});
