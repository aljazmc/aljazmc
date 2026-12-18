/** A setting like `{name}@{version}`, filled in for a version of a package. */
export default class Template {
    readonly #text: string;
    /** Matches the text filled in with any name and version. */
    readonly #pattern: RegExp;

    constructor(text: string) {
        this.#text = text;
        this.#pattern = new RegExp(
            `^${text
                .split(/\{name\}|\{version\}/)
                .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
                .join(".+")}$`,
        );
    }

    /** The text with `{name}` and `{version}` replaced. */
    fill(name: string, version: string): string {
        return this.#text
            .replaceAll("{name}", name)
            .replaceAll("{version}", version);
    }

    /** Whether a text is the template filled in with any name and version. */
    matches(text: string): boolean {
        return this.#pattern.test(text);
    }
}
