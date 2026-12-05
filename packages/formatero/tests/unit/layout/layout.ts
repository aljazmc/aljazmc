/** Prints documents of the printer at a line width, and a list to print. */
import { group, indent, line, softline } from "../../../src/printer/doc.ts";
import Layout from "../../../src/printer/layout.ts";

export const layout = (doc: Parameters<Layout["print"]>[0], lineWidth = 20) =>
    new Layout({ lineWidth, useTabs: false, indentWidth: 4 }).print(doc);

export const list = group([
    "[",
    indent([softline, "aaaaa,", line, "bbbbb,", line, "ccccc"]),
    softline,
    "]",
]);
