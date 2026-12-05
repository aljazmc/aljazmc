import { type Node, Walker } from "@aljazmc/syntax";

/** A misplaced `super`, reported like Biome's parser and syntax rules. */
export interface SuperError {
    position: number;
    category: "parse" | "syntax/correctness/noSuperWithoutExtends";
    message: string;
}

/** A class, with its extends clause. */
type Class = Extract<Node, { type: "ClassDeclaration" | "ClassExpression" }>;

const outside =
    "`super` is only valid inside of a class constructor of a subclass.";
const withoutExtends = "super() is only valid in derived class constructors";

/** A node to visit, in the class it is in and the class whose constructor it is in. */
type Visit = [
    node: Node,
    inClass: Class | undefined,
    constructorOf: Class | null,
];

/**
 * Finds `super` where Biome rejects it: a `super()` call outside a
 * constructor, looking through arrow functions, is an error of the parser,
 * and `super` in a class without `extends` one of its syntax rules. Biome
 * lints the rest of the file all the same.
 */
export default function superErrors(program: Node): SuperError[] {
    const errors: SuperError[] = [];
    /**
     * Visits a node in the class it is in, if any, and the class whose
     * constructor it is in, null in other functions, fields and blocks;
     * returns the visits of its children.
     */
    const visit = (
        node: Node,
        inClass: Class | undefined,
        constructorOf: Class | null,
    ): Visit[] => {
        const children = (
            of: Node,
            inside = inClass,
            constructs = constructorOf,
        ) =>
            Walker.children(of).map(
                (child): Visit => [child, inside, constructs],
            );
        switch (node.type) {
            case "ClassDeclaration":
            case "ClassExpression": {
                const visits: Visit[] = node.superClass
                    ? [[node.superClass, inClass, constructorOf]]
                    : [];
                for (const member of node.body.body)
                    visits.push(
                        ...(member.type === "MethodDefinition" &&
                        member.kind === "constructor"
                            ? children(member.value, node, node)
                            : children(member, node, null)),
                    );
                return visits;
            }
            case "FunctionDeclaration":
            case "FunctionExpression":
                return children(node, inClass, null);
            case "CallExpression":
                if (node.callee.type === "Super") {
                    if (!constructorOf)
                        errors.push({
                            position: node.callee.start,
                            category: "parse",
                            message: outside,
                        });
                    else if (!constructorOf.superClass)
                        errors.push({
                            position: node.callee.start,
                            category:
                                "syntax/correctness/noSuperWithoutExtends",
                            message: withoutExtends,
                        });
                    return node.arguments.map(
                        (argument): Visit => [argument, inClass, constructorOf],
                    );
                }
                break;
            case "Super":
                if (inClass && !inClass.superClass)
                    errors.push({
                        position: node.start,
                        category: "syntax/correctness/noSuperWithoutExtends",
                        message: withoutExtends,
                    });
                return [];
        }
        return children(node);
    };
    // in a loop, as a long chain or sum is as deep as it is long, the
    // children of a node in their order
    const pending: Visit[] = [[program, undefined, null]];
    while (pending.length > 0)
        pending.push(...visit(...(pending.pop() as Visit)).reverse());
    return errors;
}
