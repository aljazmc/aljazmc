import { lint } from "../lint.ts";

// the expected diagnostics leave out rules lintero does not implement
test("assignments, updates and redeclarations are tracked", () => {
    const source = [
        "const a = 1;",
        "a = 2;",
        "let b = 0;",
        "b++;",
        "var c = 1;",
        "var c = 2;",
        "function f(d) { var d = 3; return d; }",
        "class E {}",
        "E = null;",
        "try { f(c); } catch (error) { error = 1; }",
        "label: for (;;) { break label; }",
    ].join("\n");
    expect(lint(source, "a.js")).toEqual([
        "1:7 lint/correctness/noUnusedVariables This variable a is unused.",
        "2:1 lint/correctness/noConstAssign Can't assign a because it's a constant.",
        "3:5 lint/correctness/noUnusedVariables This variable b is unused.",
        "5:5 lint/correctness/noUnusedVariables This variable c is unused.",
        "6:5 lint/suspicious/noRedeclare 'c' is redeclared in the same scope.",
        "7:12 lint/correctness/noUnusedFunctionParameters This parameter d is unused.",
        "7:21 lint/suspicious/noRedeclare 'd' is redeclared in the same scope.",
        "8:7 lint/correctness/noUnusedVariables This class E is unused.",
        "9:1 lint/suspicious/noClassAssign The class 'E' is reassigned.",
        "10:22 lint/correctness/noUnusedVariables This variable error is unused.",
        "10:31 lint/suspicious/noCatchAssign Reassigning a catch parameter is confusing.",
        "11:25 lint/complexity/noUselessLabel Unnecessary label.",
    ]);
});
