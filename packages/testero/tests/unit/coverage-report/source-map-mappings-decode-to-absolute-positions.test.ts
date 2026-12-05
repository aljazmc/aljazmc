import Coverage from "../../../src/coverage.ts";

test("source map mappings decode to absolute positions", () => {
    // from esbuild: two generated lines, the second with two segments
    expect(Coverage.decode(";AAAA,IAAM;AACN")).toEqual([
        { line: 1, column: 0, source: 0, sourceLine: 0, sourceColumn: 0 },
        { line: 1, column: 4, source: 0, sourceLine: 0, sourceColumn: 6 },
        { line: 2, column: 0, source: 0, sourceLine: 1, sourceColumn: 0 },
    ]);
    // negative and multi-digit values, and segments without a source
    expect(Coverage.decode("A,gBAAD")).toEqual([
        { line: 0, column: 16, source: 0, sourceLine: 0, sourceColumn: -1 },
    ]);
    expect(() => Coverage.decode("A!")).toThrow(
        'The source map has "!" in its mappings.',
    );
});
