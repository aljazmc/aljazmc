import { check } from "./check.ts";

test("resolves and rejects wait for promises", async () => {
    await check(Promise.resolve(1)).resolves.toBe(1);
    await check(Promise.reject(new Error("no"))).rejects.toThrow("no");
    await expect(check(Promise.resolve(1)).rejects.toBe(1)).rejects.toThrow(
        "Received promise resolved instead of rejected",
    );
});
