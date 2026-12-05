import Includes from "../../../src/includes.ts";

test("globs with many wildcards match like those with few", () => {
    const includes = new Includes(["**/*a*b*c?.{ts,js}", "src/**/*x*y*z"]);
    expect(includes.matches("aXbYc1.ts")).toBe(true);
    expect(includes.matches("deep/in/abc1.js")).toBe(true);
    expect(includes.matches("abc.ts")).toBe(false);
    expect(includes.matches("aXbYc1.css")).toBe(false);
    // a * stays in its name, a ** goes through folders
    expect(includes.matches("a/b/c1.ts")).toBe(false);
    expect(includes.matches("src/xyz")).toBe(true);
    expect(includes.matches("src/a/b/1x2y3z")).toBe(true);
    expect(includes.matches("src/x/y/z")).toBe(false);
    expect(includes.matches("lib/xyz")).toBe(false);
});
