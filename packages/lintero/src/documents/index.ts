import { isCss, isHtml, isMarkdown, type Language } from "@aljazmc/syntax";
import CssDocument from "./css.js";
import type { Document } from "./document.js";
import HtmlDocument from "./html.js";
import MarkdownDocument from "./markdown.js";
import ScriptDocument from "./script.js";

/** How a file is parsed: as CSS, HTML, Markdown, or JavaScript and JSON. */
export type Kind = "css" | "html" | "md" | "script";

/** The language of documents that are not JavaScript, with an empty program. */
export const plain: Language = { json: false, typescript: false, jsx: false };

/** The kind of a file, by its extension. */
export function kindOf(file: string): Kind {
    if (isCss(file)) return "css";
    if (isHtml(file)) return "html";
    if (isMarkdown(file)) return "md";
    return "script";
}

/** Parses a text into a document of a kind, throwing a ParseError when it cannot. */
export function parseDocument(
    kind: Kind,
    text: string,
    language: Language,
): Document {
    switch (kind) {
        case "css":
            return new CssDocument(text, language);
        case "html":
            return new HtmlDocument(text, language);
        case "md":
            return new MarkdownDocument(text, language);
        default:
            return new ScriptDocument(text, language);
    }
}
