/**
 * Draws `.github/assets/terminal.svg`, the session at the top of README.md,
 * from a real run of the built lintero and formatero on a small module, so
 * the picture shows what the tools print. It is drawn as formatero formats
 * it, indented by 4 like the rest of the repository. A test in
 * `tests/terminal/` fails when it is out of date; draw it again with `yarn b:formatero &&
 * yarn b:lintero && node .github/scripts/terminal.ts`.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = join(import.meta.dirname, "../..");
export const picture = join(root, ".github/assets/terminal.svg");

/** The module of the session: unsorted imports, a debugger, no formatting. */
const module = `import { double } from "./double.ts"
import { add } from "./add.ts"

export function sum(values: number[]) {
  debugger
  return values.map(double).reduce(add, 0)
}
`;

/** What the user types, and the package that runs. */
const commands: [string, "lintero" | "formatero", string[]][] = [
    ["npx lintero", "lintero", []],
    ["npx lintero --write --unsafe", "lintero", ["--write", "--unsafe"]],
    ["npx formatero", "formatero", []],
    ["npx formatero --write", "formatero", ["--write"]],
    ["npx formatero && npx lintero", "formatero", []],
];

/** Runs the session in a folder of its own, returns its lines. */
export function session(): string[] {
    const directory = mkdtempSync(join(tmpdir(), "terminal-"));
    try {
        writeFileSync(join(directory, "sum.ts"), module);
        const lines: string[] = [];
        for (const [typed, name, args] of commands) {
            lines.push(`$ ${typed}`);
            const run = (tool: string, more: string[]) => {
                try {
                    return execFileSync(
                        process.execPath,
                        [join(root, `packages/${tool}/bin/main.js`), ...more],
                        { cwd: directory, encoding: "utf8" },
                    );
                } catch (error) {
                    return (error as { stdout: string }).stdout;
                }
            };
            let output = run(name, args);
            // the last line checks both, as a pre-commit hook would
            if (typed.includes("&&")) output += run("lintero", []);
            lines.push(...output.trimEnd().split("\n").filter(Boolean));
        }
        return lines;
    } finally {
        rmSync(directory, { recursive: true, force: true });
    }
}

const xml = (text: string) =>
    text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The bash prompt of Debian, in the colours its `.bashrc` gives it. */
const user = "aljazmc@debian";
const folder = "~/project";
const prompt = `${user}:${folder}$ `;

/** The colour of a line in the Tango palette of MATE Terminal on white:
 * an error, a warning, a change, or plain, as what was typed is. */
const colour = (line: string) =>
    line.startsWith("error:")
        ? "#cc0000"
        : line.startsWith("warn:")
          ? "#c4a000"
          : /^(fixed|formatted|unformatted):/.test(line)
            ? "#06989a"
            : "#000000";

/** A line as SVG text: what was typed after the prompt, or the output. */
const draw = (line: string) =>
    line.startsWith("$ ")
        ? `<tspan fill="#4e9a06" font-weight="bold">${user}</tspan>:<tspan fill="#3465a4" font-weight="bold">${folder}</tspan>$ ${xml(line.slice(2))}`
        : xml(line);

/** The menus of MATE Terminal. */
const menus = ["File", "Edit", "View", "Search", "Terminal", "Help"];

/** The lines as MATE Terminal on Debian with the Menta theme, in SVG. */
export function svg(lines: string[]): string {
    const size = 14;
    const height = 20;
    const shown = lines.map((line) =>
        line.startsWith("$ ") ? prompt + line.slice(2) : line,
    );
    const width = Math.ceil(
        Math.max(...shown.map((line) => line.length)) * size * 0.6 + 40,
    );
    const bar = 28;
    const menu = bar + 24;
    const top = menu + 22;
    const total = top + (lines.length - 1) * height + 14;
    const frame = `M0.5 ${total - 0.5}V6.5a6 6 0 0 1 6-6H${width - 6.5}a6 6 0 0 1 6 6V${total - 0.5}Z`;
    const title = `M0.5 ${bar}V6.5a6 6 0 0 1 6-6H${width - 6.5}a6 6 0 0 1 6 6V${bar}Z`;
    let x = 10;
    const items = menus
        .map((name) => {
            const item = `<text x="${x}" y="${bar + 17}">${name}</text>`;
            x += Math.round(name.length * 7.4 + 16);
            return item;
        })
        .join("");
    const text = lines
        .map(
            (line, index) =>
                `        <text x="8" y="${top + index * height}" fill="${colour(line)}">${draw(line)}</text>`,
        )
        .join("\n");
    const buttons = width - 66;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${total}" viewBox="0 0 ${width} ${total}" role="img" aria-label="lintero and formatero in MATE Terminal on Debian">
    <title>lintero and formatero checking and fixing a module</title>
    <defs>
        <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fbfbfb"/>
            <stop offset="1" stop-color="#d9d9d6"/>
        </linearGradient>
    </defs>
    <path d="${frame}" fill="#ffffff" stroke="#8f8f8b"/>
    <path d="${title}" fill="url(#bar)" stroke="#8f8f8b"/>
    <rect x="1" y="${bar}" width="${width - 2}" height="${menu - bar}" fill="#f2f1f0"/>
    <path d="M1 ${menu - 0.5}H${width - 1}" stroke="#d3d2cf"/>
    <rect x="${width - 14}" y="${menu}" width="13" height="${total - menu - 1}" fill="#ededeb"/>
    <rect x="${width - 12}" y="${menu + 3}" width="9" height="${total - menu - 7}" rx="4.5" fill="#c3c2bf"/>
    <g transform="translate(8 6)">
        <rect width="16" height="16" rx="2" fill="#2e3436"/>
        <path d="M3.5 5l3 2.5-3 2.5M8 11h4" fill="none" stroke="#ffffff" stroke-width="1.4"/>
    </g>
    <text x="${width / 2}" y="19" text-anchor="middle" font-family="DejaVu Sans, Cantarell, sans-serif" font-size="13" font-weight="bold" fill="#3c3c3c">${prompt.slice(0, -2).replace(":", ": ")}</text>
    <g transform="translate(${buttons} 7)" fill="none" stroke="#4c4c4c" stroke-width="1.6">
        <path d="M4 11h9"/>
        <rect x="24.5" y="2.5" width="9" height="9"/>
        <path d="M45 2.5l8 8M53 2.5l-8 8"/>
    </g>
    <g font-family="DejaVu Sans, Cantarell, sans-serif" font-size="13" fill="#2e3436">${items}</g>
    <g font-family="DejaVu Sans Mono, Liberation Mono, monospace" font-size="${size}" xml:space="preserve">
${text}
    </g>
</svg>
`;
}

if (import.meta.main) {
    writeFileSync(picture, svg(session()));
    console.log(`Drew ${picture}`);
}
