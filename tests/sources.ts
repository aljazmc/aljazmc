/**
 * Sources of any size for the performance tests, `size` blocks of the
 * usual constructs of a language, each with names of its own.
 */

const typescriptBlock = (i: number) => `
/** Item ${i}, found by its id. */
export interface Item${i} {
    id: number;
    name?: string;
    tags: readonly string[];
}

export function find${i}(items: Item${i}[], id: number): Item${i} | undefined {
    for (const item of items) if (item.id === id) return item;
    return undefined;
}

export class Store${i}<T extends { id: number }> {
    #items = new Map<number, T>();
    add(item: T): this {
        this.#items.set(item.id, item);
        return this;
    }
    get size() {
        return this.#items.size;
    }
}

export const names${i} = (items: Item${i}[]) =>
    items
        .filter((item) => item.name !== undefined && item.tags.length > 0)
        .map((item) => \`\${item.id}: \${item.name}\`)
        .sort()
        .join(", ");

switch (find${i}([], ${i})?.id) {
    case ${i}:
        console.log("found", ${i});
        break;
    default:
        console.log(\`not found: \${${i}}\`);
}
`;

const markdownBlock = (i: number) => `## Heading ${i}

Some *emphasis*, **strong** and \`code\`, with a [link](https://example.org/${i}).

- item ${i}
- item
  1. nested

| a   | b   |
| --- | --- |
| ${i} | x   |

\`\`\`ts
const a${i} = 1;
\`\`\`

`;

const cssBlock = (i: number) => `.c${i} > a:hover,
#id${i} {
    color: rgb(${i % 255} 0 0 / 50%);
    margin: calc(1px + ${i}em) auto;
}

@media (min-width: ${i}px) {
    .d${i} {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
    }
}
`;

const yamlBlock = (i: number) => `key${i}:
    list:
        - a: ${i}
          b: "text ${i}"
        - [x, y, { z: ${i} }]
    block: |
        line ${i}
        more
`;

const htmlBlock = (i: number) =>
    `<section id="s${i}"><h2>Title ${i}</h2><p>Text <b>bold</b> and <a href="/${i}">a link</a>.</p><ul><li>one</li><li>two</li></ul></section>\n`;

const blocks = (size: number, block: (i: number) => string) =>
    Array.from({ length: size }, (_, i) => block(i)).join("");

export const typescript = (size: number) => blocks(size, typescriptBlock);
export const markdown = (size: number) => blocks(size, markdownBlock);
export const css = (size: number) => blocks(size, cssBlock);
export const yaml = (size: number) => blocks(size, yamlBlock);
export const html = (size: number) =>
    `<div>\n${blocks(size, htmlBlock)}</div>\n`;

/** A statement of one long expression: a member chain, an array, a sum or a call. */
export const chain = (size: number) =>
    `const x = a${blocks(size, (i) => `.m${i}(arg${i})`)};\n`;
export const array = (size: number) =>
    `const x = [${Array.from({ length: size }, (_, i) => `"item${i}"`).join(", ")}];\n`;
export const sum = (size: number) =>
    `const x = ${Array.from({ length: size }, (_, i) => `v${i}`).join(" + ")};\n`;
export const call = (size: number) =>
    `f(${Array.from({ length: size }, (_, i) => `{ a${i}: ${i} }`).join(", ")}, () => {\n    g();\n});\n`;

/** Imports of names from modules, neither in order. */
export const imports = (size: number) =>
    blocks(
        size,
        (i) =>
            `import { b${size - i}, a${size - i} } from "./m${(i * 7919) % size}";\n`,
    );
