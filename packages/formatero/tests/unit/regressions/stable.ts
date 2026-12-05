import { format } from "../format.ts";

/** Formats, and checks that formatting the output changes nothing. */
export const stable = (source: string, file = "a.ts", rules: object = {}) => {
    const once = format(source, file, rules);
    expect(format(once, file, rules)).toBe(once);
    return once;
};
