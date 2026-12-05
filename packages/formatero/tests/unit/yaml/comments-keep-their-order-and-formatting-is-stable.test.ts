import { yaml } from "./yaml.ts";

test("comments keep their order and formatting is stable", () => {
    const source =
        "a:\n  - - x\n\n   # deeper\n  - |+\n    y\n#x\n    # z\nb: 1\n";
    const once = yaml(source);
    expect(yaml(once)).toBe(once);
    expect(once.indexOf("#x")).toBeLessThan(once.indexOf("# z"));
});
