import Coverage from "../../../src/coverage.ts";
import { file } from "./file.ts";

test("lcov names functions apart", () => {
    const coverage = file(
        [
            [3, 1],
            [1, 0],
        ],
        [
            ["", 1, 0],
            ["", 3, 2],
            ["run", 5, 1],
        ],
    );
    expect(Coverage.lcov("/root", [coverage])).toBe(
        [
            "TN:",
            "SF:/root/src/a.ts",
            "FN:1,(anonymous)",
            "FN:3,(anonymous)_1",
            "FN:5,run",
            "FNDA:0,(anonymous)",
            "FNDA:2,(anonymous)_1",
            "FNDA:1,run",
            "FNF:3",
            "FNH:2",
            "DA:1,0",
            "DA:3,1",
            "LF:2",
            "LH:1",
            "end_of_record",
            "",
        ].join("\n"),
    );
});
