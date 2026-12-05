/** An expect of its own for the tests of the matchers, and their messages. */
import { AssertionError } from "../../../src/expect/assertion.ts";
import Expect from "../../../src/expect/expect.ts";

/** An expect of its own, apart from the global one running these tests. */
export const check = new Expect().create();

/** The message of the assertion error a call throws. */
export const failure = (assertion: () => unknown): string => {
    try {
        assertion();
    } catch (error) {
        if (error instanceof AssertionError) return error.message;
        throw error;
    }
    throw new Error("the assertion passed");
};
