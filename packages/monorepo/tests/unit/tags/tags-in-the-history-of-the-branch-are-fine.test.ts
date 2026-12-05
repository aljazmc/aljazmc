import { git, monorepo, useTags } from "./tags.ts";

useTags();

test("tags in the history of the branch are fine", () => {
    git.run(["reset", "-q", "--hard", "v2"]);
    expect(monorepo().tags().moves).toEqual([]);
});
