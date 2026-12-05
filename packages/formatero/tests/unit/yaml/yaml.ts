/** Formats YAML, by default as a .yml file. */
import { format } from "../format.ts";

export const yaml = (source: string, rules: object = {}, file = "a.yml") =>
    format(source, file, rules);
