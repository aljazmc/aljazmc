import { git, monorepo, origin, tagged, useTags } from "./tags.ts";

useTags();

test("push moves the tags on the remote too", () => {
    monorepo().tags({ push: true });
    expect(tagged(origin, "v1")).toBe(git.run(["rev-parse", "HEAD~1"]));
    expect(tagged(origin, "v2")).toBe(git.run(["rev-parse", "HEAD"]));
    expect(monorepo().tags().moves).toEqual([]);
});
