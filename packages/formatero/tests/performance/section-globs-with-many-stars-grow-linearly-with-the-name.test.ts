import { growth, linear } from "../../../../tests/growth.ts";
import EditorConfig from "../../src/editorconfig.ts";

test("section globs with many stars grow linearly with the name", async () => {
    const editorconfig = new EditorConfig(
        "[*a*a*a*a*a*a*b]\nindent_size = 7\n",
    );
    // a name that almost matches, every way of which a backtracking matcher tries
    const name = (size: number) => `${"a".repeat(size)}.ts`;
    expect(
        await growth(name, (file) => editorconfig.rules(file), 3, 200),
    ).toBeLessThan(linear);
});
