import { packages } from "../../release.ts";
import { root, useRepository } from "./repository.ts";

useRepository();

test("the published packages, each after what it depends on", () => {
    expect(packages(root).map(({ name }) => name)).toEqual([
        "@x/config",
        "@x/a",
        "@x/b",
    ]);
    expect(packages(root)[1]).toEqual({
        name: "@x/a",
        dir: "packages/a",
        workspace: ["@x/config"],
    });
});
