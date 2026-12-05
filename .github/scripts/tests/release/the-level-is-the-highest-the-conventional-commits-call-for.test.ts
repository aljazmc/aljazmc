import { level } from "../../release.ts";
import { useRepository } from "./repository.ts";

useRepository();

test("the level is the highest the conventional commits call for", () => {
    const of = (...subjects: string[]) =>
        level(subjects.map((subject) => ({ hash: "", subject, body: "" })));
    expect(of("style: a", "test: b", "build: c", "ci: d")).toBeUndefined();
    expect(of("docs: a", "chore(x): b")).toBe("patch");
    expect(of("fix: a", "feat(lintero): b")).toBe("minor");
    expect(of("feat!: a")).toBe("major");
    expect(
        level([{ hash: "", subject: "fix: a", body: "BREAKING CHANGE: b" }]),
    ).toBe("major");
    expect(of("not conventional")).toBeUndefined();
});
