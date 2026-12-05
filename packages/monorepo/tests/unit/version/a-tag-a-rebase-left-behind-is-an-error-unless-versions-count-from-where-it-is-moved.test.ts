import { commit, git, monorepo, plan, useVersion, version } from "./version.ts";

useVersion();

test("a tag a rebase left behind is an error, unless versions count from where it is moved", () => {
    // the tagged commit is replaced, its change kept
    git.run(["commit", "-q", "--amend", "-m", "feat: packages, amended"]);
    commit("packages/a/src.ts", "fix: a");
    expect(() => plan()).toThrow(
        /^The tag .+ is not in the history of HEAD, a rebase left it behind\. Move it first, with monorepo tags --write\.$/,
    );
    expect(() => monorepo().version({ write: true })).toThrow(
        "is not in the history of HEAD",
    );
    expect(version("packages/a/package.json")).toBe("0.1.0");

    // only the fix counts, not the rebased commit the tags were on
    const expected = [
        {
            name: "@x/a",
            from: "0.1.0",
            to: "0.1.1",
            level: "patch",
            tag: "@x/a@0.1.1",
        },
    ];
    const { moved } = monorepo().tags();
    expect(
        monorepo()
            .version({ moved })
            .releases.map(({ name, from, to, level, tag }) => ({
                name,
                from,
                to,
                level,
                tag,
            })),
    ).toEqual(expected);
    monorepo().tags({ write: true });
    expect(plan()).toEqual(expected);
});
