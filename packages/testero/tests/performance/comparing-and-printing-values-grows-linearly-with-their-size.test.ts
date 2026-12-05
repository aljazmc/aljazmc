import { growth, linear } from "../../../../tests/growth.ts";
import Equality from "../../src/expect/equality.ts";
import Format from "../../src/expect/format.ts";

/** A list of records, each with nested values. */
const value = (size: number) => ({
    list: Array.from({ length: size }, (_, i) => ({
        id: i,
        name: `name ${i}`,
        tags: [i, `tag ${i}`],
        nested: { deep: { value: i, at: new Date(i) } },
    })),
});

test.each([
    {
        work: "strict equality",
        run: (size: number) => {
            const [a, b] = [value(size), value(size)];
            return () => Equality.equals(a, b, true);
        },
    },
    {
        work: "matching a subset",
        run: (size: number) => {
            const [a, b] = [value(size), value(size)];
            return () => Equality.matches(a, b);
        },
    },
    {
        work: "printing",
        run: (size: number) => {
            const a = value(size);
            return () => Format.value(a);
        },
    },
])("$work", async ({ run }) => {
    expect(await growth(run, (work) => work(), 500, 10)).toBeLessThan(linear);
});
