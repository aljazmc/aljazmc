import { parse } from "../../../src/index.ts";

test("the name of `declare global` is only the `global` keyword", () => {
    const source = "declare global {\n    var a: string;\n}\n";
    const [module] = parse(source, {
        typescript: true,
        jsx: false,
    }).program.body as {
        id: { start: number; end: number; name: string };
    }[];
    expect(module?.id.name).toBe("global");
    expect(source.slice(module?.id.start, module?.id.end)).toBe("global");
});
