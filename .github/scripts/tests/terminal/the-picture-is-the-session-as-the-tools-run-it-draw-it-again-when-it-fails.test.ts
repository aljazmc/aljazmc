import { readFileSync } from "node:fs";
import { picture, session, svg } from "../../terminal.ts";

// the picture in README.md shows what the built tools print today
test("the picture is the session as the tools run it, draw it again when it fails", () => {
    expect(readFileSync(picture, "utf8")).toBe(svg(session()));
});
