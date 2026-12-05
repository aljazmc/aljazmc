import { growth, linear } from "../../../../tests/growth.ts";
import { array, call, chain, sum } from "../../../../tests/sources.ts";
import { parse } from "../../src/index.ts";

const typescript = (source: string) =>
    parse(source, { typescript: true, jsx: false });

test.each([
    { expression: "a member chain", make: chain, size: 500, repeat: 5 },
    { expression: "an array", make: array, size: 1000, repeat: 8 },
    { expression: "a sum", make: sum, size: 500, repeat: 10 },
    { expression: "a call", make: call, size: 300, repeat: 8 },
])("$expression", async ({ make, size, repeat }) => {
    expect(await growth(make, typescript, size, repeat)).toBeLessThan(linear);
});
