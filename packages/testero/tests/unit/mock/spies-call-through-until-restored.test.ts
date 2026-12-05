import Mocks from "../../../src/mock.ts";
import { check } from "../expect/check.ts";

test("spies call through until restored", () => {
    const object = { greet: (name: string) => `hi ${name}` };
    const spy = Mocks.spyOn(object, "greet");
    expect(object.greet("a")).toBe("hi a");
    check(spy).toHaveBeenCalledWith("a");
    spy.mockReturnValue("mocked");
    expect(object.greet("b")).toBe("mocked");
    spy.mockRestore();
    expect(object.greet("c")).toBe("hi c");
    expect(Mocks.isMockFunction(object.greet)).toBe(false);
});
