import { lint } from "../lint.ts";

// the expected diagnostics leave out rules lintero does not implement
test("types and values, declarations and their uses are told apart", () => {
    const source = [
        'import type { Shape } from "./shape";',
        'import { area, unused } from "./area";',
        "export enum Kind { Circle = 1, Square = Circle + 1 }",
        "export namespace Shapes { export const all: Shape[] = []; const hidden = 1; }",
        "type Pair<T, U> = [T, U];",
        "interface Box<T> extends Pair<T, T> { value: T; [key: string]: unknown }",
        "export class Store<T> implements Box<T> {",
        "    #items = new Map<string, T>();",
        "    static create<V>(this: void): Store<V> { return new Store<V>(); }",
        "    constructor(private readonly name: string, public value: T) {}",
        "    get size(): number { return this.#items.size; }",
        "    *[Symbol.iterator]() { yield* this.#items.values(); }",
        "    find(predicate: (item: T, index: number) => boolean): T | undefined {",
        "        for (const [key, item] of this.#items) if (predicate(item, Number(key))) return item;",
        "    }",
        "}",
        "export function measure<S extends Shape>({ kind, ...rest }: S, scale = 1): number {",
        "    let total = 0;",
        "    total += area(rest) * scale;",
        "    const label = `${kind}`;",
        '    return typeof label === "string" ? total : 0;',
        "}",
        "declare global { interface Window { store: Store<number> } }",
        "type Keys<T> = { [K in keyof T]: T[K] extends infer V ? V : never };",
        "export type { Keys };",
    ].join("\n");
    expect(lint(source)).toEqual([
        "2:16 lint/correctness/noUnusedImports Several of these imports are unused.",
        "4:65 lint/correctness/noUnusedVariables This variable hidden is unused.",
    ]);
});
