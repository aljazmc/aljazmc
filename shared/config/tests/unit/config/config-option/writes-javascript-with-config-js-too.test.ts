import { useRoot } from "../root.ts";
import { init, useInit } from "./init.ts";

useRoot();
useInit();

test("writes JavaScript with --config=js too", () => {
    expect(init("--config=js").output).toEqual(["created: tool.config.js"]);
});
