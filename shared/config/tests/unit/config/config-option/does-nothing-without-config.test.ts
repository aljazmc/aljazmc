import { useRoot } from "../root.ts";
import { init, useInit } from "./init.ts";

useRoot();
useInit();

test("does nothing without --config", () => {
    expect(init("--write")).toEqual({ given: false, output: [] });
});
