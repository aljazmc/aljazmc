import Expect from "../../../src/expect/expect.ts";
import { failure } from "./check.ts";

test("matcher results without pass fail", () => {
    const local = new Expect().create();
    local.extend({
        toBeBroken: () =>
            ({}) as unknown as { pass: boolean; message: () => string },
    });
    expect(failure(() => local(1).toBeBroken())).toBe(
        "The matcher did not return a result with pass and message.",
    );
});
