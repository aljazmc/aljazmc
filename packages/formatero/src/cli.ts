import Config from "@aljazmc/config";
import defaults from "./config.js";
import EditorConfig from "./editorconfig.js";
import { formatFiles } from "./files.js";
import Formatero from "./formatero.js";

/** The formatero command line, run in a directory, printing lines to a log. */
export default class Cli {
    readonly #log: (line: string) => void;
    readonly #directory: string;

    constructor(
        log: (line: string) => void = (line) => console.log(line),
        directory = process.cwd(),
    ) {
        this.#log = log;
        this.#directory = directory;
    }

    /**
     * Checks, or with `--write` formats, the files and folders given, all
     * without them, and returns the exit code.
     */
    async run(argv: string[]): Promise<number> {
        const config = await Config.load(
            "formatero",
            defaults,
            this.#directory,
        );
        const editorconfig = config.rules.useEditorconfig
            ? EditorConfig.load(config.root)
            : undefined;
        const formatero = new Formatero(config.rules);
        /** `.editorconfig` comes between the defaults and the config file. */
        const formateroFor = (file: string): Formatero =>
            editorconfig
                ? new Formatero(
                      Config.merge(
                          Config.merge(
                              defaults.rules,
                              editorconfig.rules(file),
                          ),
                          config.custom.rules,
                      ),
                  )
                : formatero;

        let within: (file: string) => boolean;
        try {
            within = config.within(
                argv.filter((arg) => !arg.startsWith("-")),
                this.#directory,
            );
        } catch (error) {
            this.#log(
                `error: ${error instanceof Error ? error.message : error}`,
            );
            return 1;
        }

        const passed = formatFiles(
            config.sources((file) => within(file) && formatero.formats(file)),
            (text, file) => formateroFor(file).format(text, file),
            { write: argv.includes("--write"), log: this.#log },
        );
        return passed ? 0 : 1;
    }
}
