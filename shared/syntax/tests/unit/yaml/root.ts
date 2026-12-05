/** The root node of the YAML's first document. */
import { parseYaml, type Yaml } from "../../../src/index.ts";

export const root = (source: string) =>
    parseYaml(source).documents[0]?.root as Yaml.Node;
