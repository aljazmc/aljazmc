import { chain, sum } from "../../../../../tests/sources.ts";
import { format } from "../format.ts";

test("long sums and member chains format without overflowing the stack", () => {
    // as deep as they are long once parsed, each operand inside the next
    const terms = 10_000;
    for (const source of [sum(terms), chain(terms)]) {
        const formatted = format(source);
        expect(formatted).toContain(`${terms - 1}`);
        expect(format(formatted)).toBe(formatted);
    }
});
