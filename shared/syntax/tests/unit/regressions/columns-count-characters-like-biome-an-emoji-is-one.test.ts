import { Lines, parse } from "../../../src/index.ts";
import { error } from "./error.ts";

test("columns count characters, like Biome, an emoji is one", () => {
    const source = 'x = "😀"; y;\r\nz = "é";\rw;';
    const lines = new Lines(source);
    expect(
        [source.indexOf("y"), source.indexOf("z"), source.indexOf("w")].map(
            (offset) => `${lines.line(offset)}:${lines.column(offset)}`,
        ),
    ).toEqual(["1:10", "2:1", "3:1"]);
    // parse errors name the same position
    expect(
        error(() => parse('x = "😀"; )', { typescript: false, jsx: false })),
    ).toMatch(/\(1:10\)$/);
});
