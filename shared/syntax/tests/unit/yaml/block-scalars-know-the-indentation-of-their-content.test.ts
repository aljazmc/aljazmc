import type { Yaml } from "../../../src/index.ts";
import { root } from "./root.ts";

test("block scalars know the indentation of their content", () => {
    const mapping = root(
        "a: |+\n    x\n      y\n\nb: >2-\n   z\n",
    ) as Yaml.Mapping;
    const [a, b] = mapping.entries;
    expect(a?.value).toMatchObject({
        header: "|+",
        indentation: 4,
        // kept trailing lines are content
        lines: ["    x", "      y", ""],
    });
    expect(b?.value).toMatchObject({ indicator: 2, indentation: 2 });
});
