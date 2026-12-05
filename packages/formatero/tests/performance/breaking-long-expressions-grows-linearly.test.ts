import { growth, linear } from "../../../../tests/growth.ts";
import { array, call, chain, sum } from "../../../../tests/sources.ts";
import { format } from "../unit/format.ts";

test.each([
    { expression: "a member chain", make: chain, size: 150, repeat: 4 },
    { expression: "an array", make: array, size: 1000, repeat: 1 },
    { expression: "a sum", make: sum, size: 150, repeat: 12 },
    { expression: "a call", make: call, size: 200, repeat: 2 },
])("$expression", async ({ make, size, repeat }) => {
    expect(
        await growth(make, (source) => format(source), size, repeat),
    ).toBeLessThan(linear);
});
