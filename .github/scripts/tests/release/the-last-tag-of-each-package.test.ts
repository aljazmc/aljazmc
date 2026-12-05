import { latest } from "../../release.ts";
import { root, tag, useRepository } from "./repository.ts";

useRepository();

test("the last tag of each package", () => {
    tag("@x/config@0.3.1");
    expect(latest(root)).toEqual([
        "@x/config@0.3.1",
        "@x/a@0.9.0",
        "@x/b@1.2.0",
    ]);
});
