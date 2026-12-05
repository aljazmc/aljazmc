import { isCss } from "../../../src/index.ts";

test("files are CSS by their extension", () => {
    expect(isCss("a.css")).toBe(true);
    expect(isCss("A.CSS")).toBe(true);
    expect(isCss("a.scss")).toBe(false);
});
