import { cases } from "../../biome/cases.ts";
import { hash, recorded } from "../../biome/recording.ts";
import { format } from "../format.ts";

const biome = recorded();

test.each(cases)("$name in $file", ({ file, rules, input }) => {
    const { formatted, formattedAlready } =
        biome.cases[hash({ file, rules, input })] ?? {};
    if (formatted === null) {
        // neither formats it
        expect(() => format(input, file, rules)).toThrow();
        return;
    }
    const output = format(input, file, rules);
    // what biome format --write writes, once
    expect(output).toBe(formatted);
    expect(format(output, file, rules)).toBe(output);
    // the input is formatted already where biome format finds it so
    expect(output === input).toBe(formattedAlready);
});
