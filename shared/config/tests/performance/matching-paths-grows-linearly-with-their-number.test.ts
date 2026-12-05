import { growth, linear } from "../../../../tests/growth.ts";
import Ignore from "../../src/ignore.ts";
import Includes from "../../src/includes.ts";

/** Paths of files in packages, some deep in folders. */
const paths = (size: number) =>
    Array.from(
        { length: size },
        (_, i) => `packages/p${i % 7}/src/deep/er/m${i}.test.ts`,
    );

test.each([
    {
        globs: "ignore",
        matcher: new Ignore([
            "node_modules",
            "packages/*/bin",
            "**/tmp/?.ts",
            "*.{log,tmp}",
            "/build",
        ]),
    },
    {
        globs: "includes",
        matcher: new Includes(["**/*.ts", "!**/*.test.ts", "packages/p1/**"]),
    },
])("$globs", async ({ matcher }) => {
    expect(
        await growth(
            paths,
            (all) => {
                for (const path of all) matcher.matches(path);
            },
            2000,
        ),
    ).toBeLessThan(linear);
});
