import type { Yaml } from "../../../src/index.ts";
import { root } from "./root.ts";

test("comments go with the entries after them, deeper ones into the ones before", () => {
    const mapping = root(
        "a: 1\n    # inner\n# before b\nb:\n  c: 2\n  # end of b\n",
    ) as Yaml.Mapping;
    const [a, b] = mapping.entries;
    expect(a?.inner.map(({ comment }) => comment.value)).toEqual(["# inner"]);
    expect(b?.leading.map(({ comment }) => comment.value)).toEqual([
        "# before b",
    ]);
    expect(
        ((b as Yaml.MappingEntry).value as Yaml.Mapping).endComments.map(
            ({ comment }) => comment.value,
        ),
    ).toEqual(["# end of b"]);
});
