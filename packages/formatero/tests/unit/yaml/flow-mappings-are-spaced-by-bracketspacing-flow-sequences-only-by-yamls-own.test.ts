import { yaml } from "./yaml.ts";

test("flow mappings are spaced by bracketSpacing, flow sequences only by YAML's own", () => {
    const source = "a: {b: 1}\nc: [d]\n";
    expect(yaml(source)).toBe("a: { b: 1 }\nc: [d]\n");
    expect(yaml(source, { bracketSpacing: false })).toBe("a: {b: 1}\nc: [d]\n");
    expect(yaml(source, { yaml: { bracketSpacing: true } })).toBe(
        "a: { b: 1 }\nc: [ d ]\n",
    );
});
