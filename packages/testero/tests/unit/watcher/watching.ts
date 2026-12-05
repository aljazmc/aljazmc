/** A watcher with runs and changes made by hand. */
import Watcher, { type Run } from "../../../src/watcher.ts";

/** A watcher whose runs are recorded and finish when told, with changes made by hand. */
export const watching = (
    mode: "all" | "related",
    related = async () => [] as string[],
) => {
    const runs: {
        files: string[] | undefined;
        stopped: boolean;
        finish: () => void;
    }[] = [];
    let change: (path: string) => void = () => {};
    let output = "";
    const watcher = new Watcher({
        mode,
        delay: 1,
        related,
        run: (files): Run => {
            let finish = () => {};
            const done = new Promise<void>((resolve) => {
                finish = resolve;
            });
            const run = { files, stopped: false, finish };
            runs.push(run);
            return {
                done,
                stop: () => {
                    run.stopped = true;
                    finish();
                },
            };
        },
        subscribe: (listener) => {
            change = listener;
            return () => {
                change = () => {};
            };
        },
        ignores: (path) => path.startsWith("coverage/"),
        write: (text) => {
            output += text;
        },
    });
    return {
        watcher,
        runs,
        change: (path: string) => change(path),
        output: () => output,
    };
};

export const settle = () => new Promise((resolve) => setTimeout(resolve, 20));
