import Each from "../../../src/each.ts";

test("titles from printf placeholders and object properties", () => {
    expect(Each.title("%s + %d = %i (%#)", ["a", 1.5, 2.5], 3)).toBe(
        "a + 1.5 = 2 (3)",
    );
    expect(Each.title("$a and $b.c", [{ a: "x", b: { c: [1] } }], 0)).toBe(
        "x and [1]",
    );
    expect(Each.title("%p %j %%", [{ a: 1 }, [1]], 0)).toBe('{"a": 1} [1] %');
});
