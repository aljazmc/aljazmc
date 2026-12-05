import { layout, list } from "./layout.ts";

test("groups stay flat when they fit, break when not", () => {
    expect(layout(list, 40)).toBe("[aaaaa, bbbbb, ccccc]");
    expect(layout(list, 10)).toBe("[\n    aaaaa,\n    bbbbb,\n    ccccc\n]");
});
