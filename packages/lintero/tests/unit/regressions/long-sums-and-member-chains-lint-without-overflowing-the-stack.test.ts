import { chain, sum } from "../../../../../tests/sources.ts";
import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

test("long sums and member chains lint without overflowing the stack", () => {
    // as deep as they are long once parsed, each operand inside the next
    const lintero = new Lintero(settings({ preset: "all" }));
    const terms = 10_000;
    for (const source of [sum(terms), chain(terms)])
        expect(
            lintero
                .lint(source, "a.ts")
                .filter(({ severity }) => severity === "error"),
        ).toEqual([]);
});
