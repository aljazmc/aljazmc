import type { Yaml } from "../../../src/index.ts";
import { root } from "./root.ts";

test("scalars keep their lines, quotes and properties", () => {
    const mapping = root(
        "a: one\n  two\n\n  three\nb: !!str &x 'c''s' # d\n",
    ) as Yaml.Mapping;
    const [a, b] = mapping.entries;
    expect(a?.value).toMatchObject({
        style: "plain",
        lines: ["one", "two", "", "three"],
    });
    expect(b?.value).toMatchObject({
        style: "single",
        lines: ["'c''s'"],
        properties: "!!str &x",
        comment: { value: "# d" },
    });
});
