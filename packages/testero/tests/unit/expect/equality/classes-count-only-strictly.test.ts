import Equality from "../../../../src/expect/equality.ts";

test("classes count only strictly", () => {
    class Point {
        x = 1;
    }
    expect(Equality.equals(new Point(), { x: 1 })).toBe(true);
    expect(Equality.equals(new Point(), { x: 1 }, true)).toBe(false);
});
