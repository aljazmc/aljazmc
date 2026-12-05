import { rows } from "../../benchmark.ts";

test("rows put ours first, in bold, the others relative to it", () => {
    const run = (tool: string, times: number[], found?: number) => ({
        tool,
        times,
        found,
        packages: 3,
        size: 2048,
    });
    expect(
        rows(
            [run("ours", [100, 200, 300], 0), run("other", [400], 5)],
            "files",
        ),
    ).toEqual([
        ["**ours**", "200 ms", "1.0×", "0 files", "3", "2.0 MB"],
        ["other", "400 ms", "2.0×", "5 files", "3", "2.0 MB"],
    ]);
    expect(rows([run("ours", [1])], "x")[0]?.[3]).toBe("n/a");
});
