import { parseYaml, type Yaml } from "../../../src/index.ts";

test("documents, directives and flow collections", () => {
    const stream = parseYaml(
        "%YAML 1.2\n--- # start\n{a: [b, c], d}\n...\n---\ne\n",
    );
    expect(stream.documents).toHaveLength(2);
    const [first] = stream.documents;
    expect(first?.prelude.map(({ text }) => text)).toEqual(["%YAML 1.2"]);
    expect(first?.startComment?.value).toBe("# start");
    expect(first?.explicitEnd).toBe(true);
    const flow = first?.root as Yaml.FlowMapping;
    expect(flow.items.map((item) => item.pair)).toEqual([true, false]);
    expect(flow.items[0]?.value?.type).toBe("FlowSequence");
});
