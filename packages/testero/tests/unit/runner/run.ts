/** Runs tests declared on a collector of their own. */
import Collector from "../../../src/collector.ts";
import Runner, { type Result } from "../../../src/runner.ts";

/** Collects tests declared by a callback, then runs them. */
export const run = async (
    declare: (collector: Collector) => void,
    settings: Partial<ConstructorParameters<typeof Runner>[0]> = {},
): Promise<Result[]> => {
    const collector = new Collector();
    declare(collector);
    collector.close();
    const { results } = await new Runner({ timeout: 100, ...settings }).run(
        collector.root,
    );
    return results;
};

export const statuses = (results: Result[]) =>
    results.map(({ test, status }) => `${test.fullName}: ${status}`);
