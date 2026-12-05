import { format } from "../format.ts";
import { yaml } from "./yaml.ts";

test("in its own files, Markdown blocks and only when enabled", () => {
    expect(yaml("a:   1\n", {}, "a.yaml")).toBe("a: 1\n");
    expect(format("```yaml\na:\n  b:   1\n```\n", "a.md", {})).toBe(
        "```yaml\na:\n    b: 1\n```\n",
    );
    expect(yaml("a:   1\n", { yaml: { enabled: false } })).toBe("a:   1\n");
});
