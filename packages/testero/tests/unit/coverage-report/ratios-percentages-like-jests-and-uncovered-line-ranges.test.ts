import Coverage from "../../../src/coverage.ts";
import { file } from "./file.ts";

test("ratios, percentages like Jest's and uncovered line ranges", () => {
    const coverage = file(
        [
            [1, 1],
            [2, 0],
            [3, 0],
            [4, 0],
            [6, 2],
            [9, 0],
        ],
        [
            ["a", 1, 1],
            ["b", 2, 0],
            ["c", 6, 3],
        ],
    );
    expect(Coverage.lines(coverage)).toEqual({ covered: 2, total: 6 });
    expect(Coverage.functions(coverage)).toEqual({ covered: 2, total: 3 });
    expect(Coverage.percent(Coverage.lines(coverage))).toBe(33.33);
    expect(Coverage.percent(Coverage.functions(coverage))).toBe(66.66);
    expect(Coverage.uncovered(coverage)).toBe("2-4,9");
    expect(
        Coverage.sum([Coverage.lines(coverage), { covered: 3, total: 4 }]),
    ).toEqual({ covered: 5, total: 10 });
    // nothing to run counts as covered, unless no test loaded the file
    expect(Coverage.percent({ covered: 0, total: 0 })).toBe(100);
    expect(Coverage.percent({ covered: 0, total: 0 }, false)).toBe(0);
});
