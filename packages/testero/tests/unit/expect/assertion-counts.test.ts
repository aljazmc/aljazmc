import Expect from "../../../src/expect/expect.ts";

test("assertion counts", () => {
    const counting = new Expect();
    const local = counting.create();
    counting.reset();
    local.assertions(2);
    local(1).toBe(1);
    expect(counting.verify()[0]?.message).toContain(
        "Expected 2 assertions to be called but received 1 assertion call.",
    );
    counting.reset();
    local.hasAssertions();
    expect(counting.verify()).toHaveLength(1);
});
