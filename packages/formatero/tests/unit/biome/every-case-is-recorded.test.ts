import { cases } from "../../biome/cases.ts";
import { hash, recorded } from "../../biome/recording.ts";

test("every case is recorded, run yarn record:formatero after changing one", () => {
    const biome = recorded();
    expect(biome.biome).toBe("2.6.6");
    expect(cases.filter((c) => !biome.cases[hash(c)])).toEqual([]);
});
