import { plan, useVersion } from "./version.ts";

useVersion();

test("nothing changed, nothing is released", () => {
    expect(plan()).toEqual([]);
});
