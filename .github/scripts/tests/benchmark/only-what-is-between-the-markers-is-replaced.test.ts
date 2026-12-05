import { replace } from "../../benchmark.ts";

test("only what is between the markers is replaced", () => {
    const text =
        "a\n<!-- benchmark:start -->\nold\n<!-- benchmark:end -->\nb\n";
    expect(replace(text, "new")).toBe(
        "a\n<!-- benchmark:start -->\n\nnew\n\n<!-- benchmark:end -->\nb\n",
    );
    expect(() => replace("no markers", "new")).toThrow("No benchmark markers");
});
