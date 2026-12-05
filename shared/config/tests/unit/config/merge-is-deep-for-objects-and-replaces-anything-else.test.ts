import Config from "../../../src/config.ts";
import { useRoot } from "./root.ts";

useRoot();

test("merge is deep for objects and replaces anything else", () => {
    const merged = Config.merge(
        { ignore: ["a"], rules: { a: 1, nested: { b: 2, c: 3 } } },
        { ignore: ["b"], rules: { nested: { c: 4 } } },
    );
    expect(merged).toEqual({
        ignore: ["b"],
        rules: { a: 1, nested: { b: 2, c: 4 } },
    });
});
