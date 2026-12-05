import Mocks from "../../../src/mock.ts";

test("implementations, once and in order", async () => {
    const fn = Mocks.fn()
        .mockReturnValue("default")
        .mockReturnValueOnce("first");
    expect([fn(), fn()]).toEqual(["first", "default"]);
    fn.mockResolvedValueOnce("later");
    await expect(fn()).resolves.toBe("later");
    fn.mockReset();
    expect(fn()).toBeUndefined();
    expect(fn.mock.calls).toHaveLength(1);
    fn.mockClear();
    expect(fn.mock.calls).toHaveLength(0);
});
