import { check } from "./check.ts";

test("asymmetric matchers match by a rule", () => {
    check({ id: 7, name: "a", tags: ["x", "y"] }).toEqual({
        id: check.any(Number),
        name: check.stringMatching(/^a/),
        tags: check.arrayContaining(["y"]),
    });
    check({ a: 1, b: 2 }).toEqual(check.objectContaining({ a: 1 }));
    check("hello").toEqual(check.stringContaining("ell"));
    check(null).not.toEqual(check.anything());
    check(0.301).toEqual(check.closeTo(0.3, 2));
    check({ a: 1 }).toEqual(check.not.objectContaining({ b: 1 }));
});
