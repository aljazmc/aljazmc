import { notes } from "../../release.ts";
import { commit, git, root, tag, useRepository } from "./repository.ts";

useRepository();

test("notes list the commits since the version before, by kind", () => {
    commit("feat: rules", "packages/a/src/rules.ts");
    commit("fix(config): paths", "shared/config/src/index.ts");
    commit("feat!: drop an option", "packages/a/src/options.ts");
    commit("test: more", "packages/a/tests/a.test.ts");
    commit("docs: b only", "packages/b/README.md");
    commit("version: update @x/a to v0.10.0", "packages/a/version.txt");
    tag("@x/a@0.10.0");
    const hash = git("log", "-1", "--format=%h", "HEAD~2");
    expect(
        notes(root, "@x/a@0.10.0", { environment: "Built with Node 26." }),
    ).toBe(
        [
            "[@x/a 0.10.0 on npm](https://www.npmjs.com/package/@x/a/v/0.10.0) · [changes since 0.9.0](https://github.com/aljazmc/aljazmc/compare/%40x%2Fa%400.9.0...%40x%2Fa%400.10.0)",
            "",
            "### Breaking changes",
            "",
            `- drop an option (${git("log", "-1", "--format=%h", "HEAD~3")})`,
            "",
            "### Features",
            "",
            `- rules (${git("log", "-1", "--format=%h", "HEAD~5")})`,
            "",
            "### Fixes",
            "",
            `- paths (${git("log", "-1", "--format=%h", "HEAD~4")})`,
            "",
            "### Other changes",
            "",
            `- more (${hash})`,
            "",
            "Built with Node 26.",
            "",
        ].join("\n"),
    );
});
