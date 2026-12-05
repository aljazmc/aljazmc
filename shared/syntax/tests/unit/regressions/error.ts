import { ParseError } from "../../../src/index.ts";

/** The message of the ParseError a parse throws, or undefined when it parses. */
export const error = (run: () => unknown): string | undefined => {
    try {
        run();
        return undefined;
    } catch (thrown) {
        if (thrown instanceof ParseError) return thrown.message;
        throw thrown;
    }
};
