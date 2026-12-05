import Config from "../../../../src/config.ts";
import { root } from "../root.ts";

/** A config of the temporary root, collecting its warnings. */
export const config = (ignore: string[] = []) => {
    const warnings: string[] = [];
    const found = new Config({ ignore, rules: {} }, root);
    found.warn = (message) => warnings.push(message);
    return { config: found, warnings };
};
