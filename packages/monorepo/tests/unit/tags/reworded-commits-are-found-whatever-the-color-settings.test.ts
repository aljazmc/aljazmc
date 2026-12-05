import { git, monorepo, useTags } from "./tags.ts";

useTags();

test("reworded commits are found whatever the color settings", () => {
    git.run(["config", "color.ui", "always"]);
    git.run(["config", "log.showSignature", "true"]);
    expect(
        monorepo()
            .tags()
            .moves.map(({ name, to }) => [name, to]),
    ).toEqual([
        ["v1", git.run(["rev-parse", "HEAD~1"])],
        ["v2", git.run(["rev-parse", "HEAD"])],
    ]);
});
