import type { Yaml } from "../../../src/index.ts";
import { root } from "./root.ts";

test("block collections, compact ones in sequences and indentless sequences", () => {
    const mapping = root(
        "a:\n  - b: 1\n    c: 2\n  - - d\ne:\n- f\n",
    ) as Yaml.Mapping;
    expect(mapping.type).toBe("Mapping");
    const [a, e] = mapping.entries;
    const items = ((a as Yaml.MappingEntry).value as Yaml.Sequence).items;
    expect(items.map((item) => item.value?.type)).toEqual([
        "Mapping",
        "Sequence",
    ]);
    expect(
        ((items[0] as Yaml.SequenceItem).value as Yaml.Mapping).entries,
    ).toHaveLength(2);
    expect(e?.value?.type).toBe("Sequence");
});
