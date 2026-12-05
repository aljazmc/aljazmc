import { git, monorepo, tagged, useTags } from "./tags.ts";

useTags();

test("tags of dropped commits are left alone", () => {
    git.run(["reset", "-q", "--hard", "HEAD~1"]);
    const { moves } = monorepo().tags({ write: true });
    const v2 = moves.find((move) => move.name === "v2");
    expect(v2?.to).toBeUndefined();
    expect(tagged(git, "v2")).toBe(v2?.from);
});
