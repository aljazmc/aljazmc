import { growth, linear } from "../../../../tests/growth.ts";
import Ignore from "../../src/ignore.ts";
import Includes from "../../src/includes.ts";

test.each([
    { globs: "includes", matcher: new Includes(["**/*a*a*a*a*a*a*b"]) },
    { globs: "ignore", matcher: new Ignore(["*a*a*a*a*a*a*b"]) },
])("$globs", async ({ matcher }) => {
    // a name that almost matches, every way of which a backtracking matcher tries
    const name = (size: number) => `${"a".repeat(size)}.ts`;
    expect(
        await growth(name, (path) => matcher.matches(path), 3, 200),
    ).toBeLessThan(linear);
});
