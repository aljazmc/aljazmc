import {
    type Html,
    type Language,
    type Node,
    type Parsed,
    ParseError,
    parse,
    parseHtml,
} from "@aljazmc/syntax";
import type { Source } from "../analysis/context.js";
import type { Rule } from "../rules.js";
import {
    blocks,
    type Document,
    empty,
    type Handlers,
    handle,
} from "./document.js";

/** A script or style of an HTML file, linted like a file of its language. */
export interface Embedded {
    /** `css` for styles of any type, `json` for import maps and JSON data. */
    kind: "css" | "js" | "json";
    content: Html.Text;
}

/** An HTML file, its scripts and styles are linted as files of their own. */
export default class HtmlDocument implements Document {
    readonly language: Language;
    readonly parsed: Parsed;
    readonly trees: Partial<Source>;
    readonly errors = [];
    readonly script = false;
    readonly #root: Html.Root;

    constructor(text: string, language: Language) {
        this.language = language;
        this.#root = parseHtml(text);
        this.parsed = empty(text, blocks(this.#root.comments));
        this.trees = {
            html: this.#root,
            htmlParents: HtmlDocument.#parents(this.#root),
        };
    }

    runs(rule: Rule): boolean {
        return rule.languages.includes("html");
    }

    traverse(handlers: Handlers): void {
        const visit = (element: Html.Element) => {
            handle(handlers, "HtmlElement", element);
            for (const child of element.children)
                if (child.type === "Element") visit(child);
            handle(handlers, "HtmlElement:exit", element);
        };
        handle(handlers, "HtmlRoot", this.#root);
        for (const child of this.#root.children)
            if (child.type === "Element") visit(child);
    }

    /**
     * The scripts and styles in their order, without scripts of types that
     * are not JavaScript nor JSON, like templates.
     */
    embedded(): Embedded[] {
        return this.#elements().flatMap(({ element, content }) => {
            const kind =
                element.tag === "style" ? "css" : HtmlDocument.#kind(element);
            return kind ? [{ kind, content }] : [];
        });
    }

    /**
     * The names of the top level imports and variables of module scripts.
     * They are collected for templates to use, and are not reported as
     * unused in any script of the file.
     */
    bindings(): Set<string> {
        const names = new Set<string>();
        const pattern = (node: Node | null | undefined): void => {
            if (!node) return;
            switch (node.type) {
                case "Identifier":
                    names.add(node.name);
                    return;
                case "ObjectPattern":
                    for (const property of node.properties)
                        if (property.type === "RestElement")
                            pattern(property.argument);
                        else if (property.type === "Property")
                            pattern(property.value);
                    return;
                case "ArrayPattern":
                    for (const element of node.elements) pattern(element);
                    return;
                case "AssignmentPattern":
                    pattern(node.left);
                    return;
                case "RestElement":
                    pattern(node.argument);
                    return;
            }
        };
        for (const { element, content } of this.#elements()) {
            if (element.tag !== "script") continue;
            const type = HtmlDocument.#type(element);
            if (type?.value?.text.toLowerCase() !== "module") continue;
            let program: Node;
            try {
                program = parse(content.value, {
                    typescript: false,
                    jsx: false,
                }).program;
            } catch (error) {
                if (error instanceof ParseError) continue;
                throw error;
            }
            if (program.type !== "Program") continue;
            for (let statement of program.body) {
                if (
                    statement.type === "ExportNamedDeclaration" &&
                    statement.declaration
                )
                    statement = statement.declaration;
                if (statement.type === "ImportDeclaration")
                    for (const specifier of statement.specifiers) {
                        if (
                            specifier.type === "ImportSpecifier" ||
                            specifier.type === "ImportDefaultSpecifier" ||
                            specifier.type === "ImportNamespaceSpecifier"
                        )
                            names.add(specifier.local.name);
                    }
                else if (statement.type === "VariableDeclaration")
                    for (const declarator of statement.declarations)
                        pattern(declarator.id);
            }
        }
        return names;
    }

    /** The scripts and styles with text, inner ones first, in their order. */
    #elements(): { element: Html.Element; content: Html.Text }[] {
        const found: { element: Html.Element; content: Html.Text }[] = [];
        const collect = (children: Html.Child[]) => {
            for (const child of children) {
                if (child.type !== "Element") continue;
                collect(child.children);
                const content = child.children[0];
                // styles of any type are CSS
                if (
                    (child.tag === "script" || child.tag === "style") &&
                    content?.type === "Text"
                )
                    found.push({ element: child, content });
            }
        };
        collect(this.#root.children);
        return found;
    }

    static #type(element: Html.Element): Html.Attribute | undefined {
        return element.attributes.find(
            (attribute) => attribute.name.toLowerCase() === "type",
        );
    }

    /** How a script is read by its type: JavaScript, JSON, or not at all. */
    static #kind(element: Html.Element): "js" | "json" | undefined {
        const type = HtmlDocument.#type(element);
        if (!type?.value) return "js";
        const value = type.value.text.toLowerCase();
        if (
            [
                "module",
                "text/javascript",
                "application/javascript",
                "application/ecmascript",
            ].includes(value)
        )
            return "js";
        if (value === "importmap" || value === "application/json")
            return "json";
        return undefined;
    }

    static #parents(root: Html.Root): Map<Html.Child, Html.Element> {
        const parents = new Map<Html.Child, Html.Element>();
        const link = (element: Html.Element) => {
            for (const child of element.children) {
                parents.set(child, element);
                if (child.type === "Element") link(child);
            }
        };
        for (const child of root.children)
            if (child.type === "Element") link(child);
        return parents;
    }
}
