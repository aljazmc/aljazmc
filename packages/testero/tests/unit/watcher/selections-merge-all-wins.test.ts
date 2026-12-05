import Watcher from "../../../src/watcher.ts";

test("selections merge, all wins", () => {
    expect(Watcher.merge(undefined, ["b"])).toEqual(["b"]);
    expect(Watcher.merge(["b"], ["a", "b"])).toEqual(["a", "b"]);
    expect(Watcher.merge(["a"], "all")).toBe("all");
    expect(Watcher.merge("all", ["a"])).toBe("all");
});
