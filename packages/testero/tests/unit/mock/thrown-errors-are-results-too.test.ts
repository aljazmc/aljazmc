import Mocks from "../../../src/mock.ts";

test("thrown errors are results too", () => {
    const fn = Mocks.fn(() => {
        throw new Error("x");
    });
    expect(() => fn()).toThrow("x");
    expect(fn.mock.results[0]?.type).toBe("throw");
});
