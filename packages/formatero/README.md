# formatero

[![CI](https://github.com/aljazmc/aljazmc/actions/workflows/ci.yml/badge.svg)](https://github.com/aljazmc/aljazmc/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@aljazmc/formatero?logo=npm&color=cb3837)](https://www.npmjs.com/package/@aljazmc/formatero)
[![npm downloads](https://img.shields.io/npm/dm/@aljazmc/formatero?logo=npm&color=cb3837&label=downloads)](https://www.npmjs.com/package/@aljazmc/formatero)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Install size](https://img.shields.io/npm/unpacked-size/@aljazmc/formatero?label=install%20size)](https://www.npmjs.com/package/@aljazmc/formatero?activeTab=code)
[![Types: TypeScript](https://img.shields.io/npm/types/@aljazmc/formatero?logo=typescript&logoColor=white&color=3178c6)](https://www.npmjs.com/package/@aljazmc/formatero)
[![Last commit](https://img.shields.io/github/last-commit/aljazmc/aljazmc?path=packages%2Fformatero&label=last%20commit)](https://github.com/aljazmc/aljazmc/commits/main/packages/formatero)
[![Node.js](https://img.shields.io/node/v/@aljazmc/formatero?logo=nodedotjs&logoColor=white&color=5fa04e)](https://nodejs.org/)
[![Third-party dependencies: none](https://img.shields.io/badge/third--party%20dependencies-none-brightgreen)](package.json)
[![Biome 2.6.6 compatible](https://img.shields.io/badge/Biome-2.6.6%20compatible-60a5fa?logo=biome&logoColor=white)](https://biomejs.dev/formatter/)
[![Tests](https://img.shields.io/badge/tests-155%20passing-brightgreen)](#tests)
[![TypeScript 7](https://img.shields.io/badge/TypeScript-7%20strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

A dependency-free code formatter for CSS, HTML, JavaScript, JSON, JSX,
Markdown, TypeScript and YAML, written in TypeScript. It takes the same
options as [Biome](https://biomejs.dev/) 2.6.6 and prints the same output,
so a project already formatted by Biome remains unchanged.

```sh
npx @aljazmc/formatero --write
```

## Features

- **Eight languages, one tool.** CSS, HTML, JavaScript, JSON, JSX, Markdown,
  TypeScript and YAML, as well as fenced code in Markdown and scripts and
  styles in HTML, each according to the rules of its own language.
- **Biome compatible.** The same output and the same option names,
  checked against what Biome 2.6.6 itself prints for 117 test cases.
- **Lays out code like Prettier and Biome.** Sources are reprinted from a
  syntax tree and broken to fit `lineWidth` with Wadler's algorithm.
- **Tolerates errors.** With `formatWithErrors`, files that do not parse
  are still formatted by their tokens.
- **Respects `.editorconfig`.** Indentation, line endings and the final
  newline can be taken from it.
- **Nothing else to install.** No third-party packages: the parser is
  [`@aljazmc/syntax`](../../shared/syntax), bundled in.

| Feature                     | Description                                                               |
| --------------------------- | ------------------------------------------------------------------------- |
| `.editorconfig`             | Optionally takes indentation, line endings and final newline from it.     |
| CSS                         | Formats `.css` files and `<style>` content, one declaration per line.     |
| Error tolerance             | With `formatWithErrors`, formats files that do not parse by their tokens. |
| HTML                        | Opt-in, formats `.html` and `.htm` files with their scripts and styles.   |
| JavaScript, JSX, TypeScript | Reprints the syntax tree, breaking long lines to fit `lineWidth`.         |
| JSON                        | Reprints `.json` and `.jsonc` files, `package.json` always expanded.      |
| Markdown                    | Normalizes markers, fences, tables and spacing, and formats fenced code.  |
| Other text files            | Reindented line by line.                                                  |
| Suppressions                | `formatero-ignore` comments keep a CSS or HTML item, or file, as written. |
| YAML                        | Reprints `.yml` and `.yaml` files by their structure, keeping values.     |

## Quick start

```sh
npm install --save-dev @aljazmc/formatero
npx formatero --config   # writes the defaults to formatero.config.ts
npx formatero            # lists unformatted files
npx formatero --write    # formats them in place
```

Requires Node.js 22.18+, 24.2+, 25 or 26.

## Usage

| Command                   | Description                                             |
| ------------------------- | ------------------------------------------------------- |
| `formatero`               | Lists unformatted files, exits with 1 if there are any. |
| `formatero --config [js]` | Writes the defaults to `formatero.config.ts` (`.js`).   |
| `formatero --write`       | Formats the files in place.                             |
| `formatero [paths]`       | Only the files in these files or folders.               |

## Configuration

`formatero.config.ts` (or `.js`) in the current directory overrides the
defaults: objects are merged deeply, anything else, like `ignore`, is
replaced. Language sections (`css`, `html`, `javascript`, `json`,
`markdown`, `yaml`) can override any shared option for their language.

```js
export default {
    ignore: [".git", "node_modules"],
    rules: {
        indentStyle: "space",
        indentWidth: 4,
        javascript: { semicolons: "asNeeded" },
        json: { indentWidth: 2 },
    },
};
```

### Shared options

| Option              | Default  | Values                             | Description                                                     |
| ------------------- | -------- | ---------------------------------- | --------------------------------------------------------------- |
| `attributePosition` | `"auto"` | `"auto"`, `"multiline"`            | One JSX or HTML attribute per line always, or only when needed. |
| `bracketSameLine`   | `false`  | boolean                            | Puts the `>` of a multi-line tag at the end of its last line.   |
| `bracketSpacing`    | `true`   | boolean                            | Writes `{ a }` instead of `{a}`.                                |
| `delimiterSpacing`  | `false`  | boolean                            | Spaces inside parentheses, brackets and interpolations.         |
| `enabled`           | `true`   | boolean                            | Formats files at all.                                           |
| `expand`            | `"auto"` | `"always"`, `"auto"`, `"never"`    | When objects and arrays get one item per line.                  |
| `formatWithErrors`  | `false`  | boolean                            | Formats files that do not parse by their tokens.                |
| `includes`          | `["**"]` | globs                              | Files to format, the last match decides, `!` excludes.          |
| `indentStyle`       | `"tab"`  | `"space"`, `"tab"`                 | Indents with tabs or spaces.                                    |
| `indentWidth`       | `2`      | number                             | Spaces per indentation level.                                   |
| `lineEnding`        | `"lf"`   | `"auto"`, `"cr"`, `"crlf"`, `"lf"` | Line endings, `"auto"` uses the operating system's.             |
| `lineWidth`         | `80`     | number                             | The width long lines are broken to fit.                         |
| `trailingNewline`   | `true`   | boolean                            | Ends every file with a newline.                                 |
| `useEditorconfig`   | `false`  | boolean                            | Reads `.editorconfig`, the config file still overrides it.      |

### Language options

| Section      | Option                  | Default      | Values                              | Description                                              |
| ------------ | ----------------------- | ------------ | ----------------------------------- | -------------------------------------------------------- |
| `css`        | `quoteStyle`            | `"double"`   | `"double"`, `"single"`              | Quotes of strings, unless the other needs fewer escapes. |
| `html`       | `enabled`               | `false`      | boolean                             | Formats HTML files, off by default.                      |
| `html`       | `indentScriptAndStyle`  | `false`      | boolean                             | Indents `<script>` and `<style>` content one level.      |
| `html`       | `selfCloseVoidElements` | `"never"`    | `"always"`, `"never"`               | Writes `<br>` or `<br />`.                               |
| `html`       | `whitespaceSensitivity` | `"css"`      | `"css"`, `"ignore"`, `"strict"`     | Where whitespace around elements may render.             |
| `javascript` | `arrowParentheses`      | `"always"`   | `"always"`, `"asNeeded"`            | Writes `(a) => a` or `a => a`.                           |
| `javascript` | `jsxQuoteStyle`         | `"double"`   | `"double"`, `"single"`              | Quotes of JSX attributes.                                |
| `javascript` | `operatorLinebreak`     | `"after"`    | `"after"`, `"before"`               | Breaks binary expressions after or before operators.     |
| `javascript` | `quoteProperties`       | `"asNeeded"` | `"asNeeded"`, `"preserve"`          | Removes needless quotes from object keys, or keeps them. |
| `javascript` | `quoteStyle`            | `"double"`   | `"double"`, `"single"`              | Quotes of strings.                                       |
| `javascript` | `semicolons`            | `"always"`   | `"always"`, `"asNeeded"`            | Semicolons after every statement, or only as needed.     |
| `javascript` | `trailingCommas`        | `"all"`      | `"all"`, `"es5"`, `"none"`          | Trailing commas in multi-line lists.                     |
| `json`       | `trailingCommas`        | `"none"`     | `"all"`, `"none"`                   | Trailing commas, `"all"` in `.jsonc` files only.         |
| `markdown`   | `formatEmbeds`          | `true`       | boolean                             | Formats fenced code in supported languages.              |
| `markdown`   | `proseWrap`             | `"preserve"` | `"always"`, `"never"`, `"preserve"` | Wraps paragraphs at the line width, joins or keeps them. |
| `yaml`       | `bracketSpacing`        | unset        | boolean                             | Spaces in flow sequences too, or in neither.             |
| `yaml`       | `quoteStyle`            | `"double"`   | `"double"`, `"single"`              | Quotes of scalars, unless the other needs fewer escapes. |

### YAML

YAML is formatted like Biome formats it:

- Collections are indented by `indentWidth`, sequences under keys too.
- Single spaces go after `:` and `-` and before comments.
- Quoted scalars receive the preferred quotes when that requires no
  additional escapes.
- Flow collections are spaced, and broken with trailing commas when long.
- Block scalars move with their content.

YAML is always indented with spaces, as it has no tabs. Unless
`yaml.bracketSpacing` is set, flow mappings follow `bracketSpacing` and
flow sequences have no spaces, like Biome's defaults.

Two behaviors deliberately differ from Biome:

- When the indentation of a key with an indentation indicator, like `|2`,
  changes, its content moves along with it. Biome leaves the content in
  place, which changes the value.
- A comment deeper than an entry, after its block scalar, stays at the
  entry's indentation. Biome moves it to the first column, and moves it
  back when it formats the result again.

### Suppressions

In CSS and HTML, a suppression comment keeps the next item, or the whole
file, as written. `biome-ignore` is accepted as a synonym of
`formatero-ignore`.

```html
<!-- formatero-ignore format: keeps the next node as written -->
<!-- formatero-ignore-all format: keeps the whole file as written -->
```

```css
/* formatero-ignore format: keeps the next rule or declaration as written */
/* formatero-ignore-all format: keeps the whole file as written */
```

## How it works

```
source
├─> src/languages/*          picks its language by extension, maps the rules
├─> @aljazmc/syntax          parses it into a syntax tree
├─> src/printer/*            turns the tree into a document, per language
├─> src/printer/layout.ts    lays the document out within lineWidth
└─> src/tokens, src/rules    formats files that do not parse, with formatWithErrors
```

| Module                    | Description                                                      |
| ------------------------- | ---------------------------------------------------------------- |
| `@aljazmc/config`         | Loads `formatero.config.ts`, finds files and matches `includes`. |
| `@aljazmc/syntax`         | Parses sources into syntax trees.                                |
| `src/cli.ts`              | Checks or writes the files of a command line, returns its code.  |
| `src/editorconfig.ts`     | Reads options from `.editorconfig`.                              |
| `src/formatero.ts`        | Picks the language of a file, formats code embedded in Markdown. |
| `src/languages`           | One class per language: its rules, printer and parse errors.     |
| `src/printer/css.ts`      | Prints CSS rules, at-rules, declarations and selectors.          |
| `src/printer/doc.ts`      | Documents of groups, indentation and line breaks.                |
| `src/printer/html`        | Prints HTML, with embedded scripts and styles.                   |
| `src/printer/javascript`  | Prints JavaScript, JSX, JSON and TypeScript trees.               |
| `src/printer/layout.ts`   | Lays documents out within the line width (Wadler's algorithm).   |
| `src/printer/markdown.ts` | Prints Markdown blocks, and fenced code by its language.         |
| `src/printer/yaml.ts`     | Prints YAML documents, block and flow collections and scalars.   |
| `src/tokens`, `src/rules` | Token stream and rules for files that do not parse.              |

## Tests

```sh
docker compose run --rm node yarn t:formatero       # all 155 tests
docker compose run --rm node yarn tunit:formatero   # the unit tests only
docker compose run --rm node yarn te2e:formatero    # the end-to-end tests only
docker compose run --rm node yarn tperf:formatero   # the performance tests
docker compose run --rm node yarn record:formatero  # records Biome 2.6.6 again
```

155 tests, run by [testero](../testero), one `test` per file, named for what
it checks, in a folder of `tests/unit/` for each subject. The Biome cases
are one table-driven `test.each`, so one `test` in the source can be many
tests in the results:

| Folder         | Tests | Checks                                                       |
| -------------- | ----- | ------------------------------------------------------------ |
| `biome`        | 118   | Each case prints as Biome prints it, and every one recorded. |
| `layout`       | 3     | Groups, indentation and line breaks within the line width.   |
| `errors`       | 3     | Files that do not parse, formatted with `formatWithErrors`.  |
| `files`        | 9     | Finding, checking and writing files on disk.                 |
| `editorconfig` | 3     | Options read from `.editorconfig` and overridden by config.  |
| `lines`        | 3     | Line endings and final newlines.                             |
| `yaml`         | 7     | YAML's own cases.                                            |
| `regressions`  | 8     | Bugs found once, kept from coming back.                      |

The cases are in `tests/biome/cases.ts`, and what Biome 2.6.6 itself did
with them in `tests/biome/biome-2.6.6.json`, recorded by
`yarn record:formatero`, which installs Biome into `.cache/`, never into the
project; run it after adding or changing a case. Each case is tested once,
against the recording: formatero must print what `biome format --write`
wrote, formatting that again must change nothing, and the input counts as
formatted only where `biome format` considered it formatted.

The performance tests in `tests/performance/` run separately: formatting an
input 8 times larger may take at most 24 times longer, in TypeScript,
Markdown, CSS, YAML and HTML, and for long chains, arrays, sums and calls. A
`.editorconfig` section glob of many `*` must match in time linear in the
length of the name. They compare ratios rather than times, so they hold on
any machine.

The end-to-end test in `tests/e2e/` runs the built command line on a case
Biome formats and on one it leaves as it is: checking fails where
`biome format` does, `--write` writes what `biome format --write` wrote,
and checking again passes.

## License

Released under the [MIT License](LICENSE).
