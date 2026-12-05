/** Organizes imports with the assist action alone. */
import Lintero from "../../../src/lintero.ts";
import { settings } from "../lint.ts";

// the action alone, without the rules
export const assist = { preset: "none", assist: { enabled: true } };

export const organize = (source: string, rules: object = {}) =>
    new Lintero(settings({ ...assist, ...rules })).fix(source, "a.ts");
