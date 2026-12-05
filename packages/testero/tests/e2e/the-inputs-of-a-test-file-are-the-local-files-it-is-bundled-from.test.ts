import { join } from "node:path";
import Transformer from "../../src/transformer.ts";
import { root, useProject, write } from "./project.ts";

useProject();

test("the inputs of a test file are the local files it is bundled from", async () => {
    write(
        "tests/math.test.ts",
        'import { add } from "../src/math.ts";\ntest("adds", () => expect(add(1, 2)).toBe(3));\n',
    );
    const transformer = new Transformer();
    try {
        const inputs = await transformer.inputs(
            join(root, "tests/math.test.ts"),
        );
        expect(inputs.sort()).toEqual([
            join(root, "src/math.ts"),
            join(root, "tests/math.test.ts"),
        ]);
    } finally {
        transformer.dispose();
    }
});
