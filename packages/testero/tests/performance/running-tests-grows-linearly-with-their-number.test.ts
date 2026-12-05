import { growth, linear } from "../../../../tests/growth.ts";
import { run } from "../unit/runner/run.ts";

test("running tests grows linearly with their number", async () => {
    // suites of tests, each with a hook around it
    const declare = (size: number) => () =>
        run(({ describe, test, hook }) => {
            for (let i = 0; i < size; i++)
                describe(`suite ${i}`, () => {
                    hook("beforeEach")(() => {});
                    test("a", () => {});
                    test("b", async () => {});
                });
        });
    expect(await growth(declare, (running) => running(), 400)).toBeLessThan(
        linear,
    );
});
