import Expect from "../../../src/expect/expect.ts";

test("async matchers are awaited, failing like the others", async () => {
    const local = new Expect().create();
    local.extend({
        async toBeEventually(received: unknown, expected: unknown) {
            return {
                pass: received === expected,
                message: () => `expected ${received} to be ${expected}`,
            };
        },
    });
    await local(1).toBeEventually(1);
    await local(1).not.toBeEventually(2);
    await expect(local(1).toBeEventually(2)).rejects.toThrow(
        "expected 1 to be 2",
    );
    await expect(local(1).not.toBeEventually(1)).rejects.toThrow(
        "expected 1 to be 1",
    );
    await expect(
        local(Promise.resolve(1)).resolves.toBeEventually(2),
    ).rejects.toThrow("expected 1 to be 2");
});
