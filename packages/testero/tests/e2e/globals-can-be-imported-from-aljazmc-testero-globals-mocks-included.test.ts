import { testero, useProject, write } from "./project.ts";

useProject();

test("globals can be imported from @aljazmc/testero/globals, mocks included", async () => {
    write(
        "tests/globals.test.js",
        [
            'import { expect, jest, test } from "@aljazmc/testero/globals";',
            "",
            'test("mocks", () => {',
            "    const fn = jest.fn().mockReturnValue(1);",
            "    expect(fn()).toBe(1);",
            "    expect(fn).toHaveBeenCalledTimes(1);",
            "});",
            "",
        ].join("\n"),
    );
    const { passed } = await testero();
    expect(passed).toBe(true);
});
