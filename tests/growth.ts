/**
 * How the time of some work grows with its input, for the performance tests
 * in the `tests/performance/` folders: the time on an input `factor` times
 * larger over the time on the input. A ratio, unlike a time, is about the
 * same on a fast machine and a slow one, so the tests hold in CI and on a
 * laptop alike. Linear work grows about `factor` times, quadratic work by
 * its square.
 */

/** How many times larger the large input is. */
export const factor = 8;

/**
 * The most linear work may grow, three times the factor, for the noise of a
 * busy machine: work growing like n log n stays well below it, quadratic
 * work, growing 64 times, far above it.
 */
export const linear = 3 * factor;

/** Milliseconds a work takes, until it settles if it returns a promise. */
const time = async (work: () => unknown) => {
    const start = performance.now();
    await work();
    return performance.now() - start;
};

/**
 * How many times longer the work takes on an input `factor` times larger,
 * each input made by `make` and warmed up before it is timed. The inputs
 * take turns, so a busy moment of the machine slows both alike, and the
 * fastest of seven runs of each counts, the one slowed least. Each run does
 * the work `repeat` times, for work too quick to time once.
 */
export async function growth<T>(
    make: (size: number) => T,
    work: (input: T) => unknown,
    size: number,
    repeat = 1,
): Promise<number> {
    const small = make(size);
    const large = make(size * factor);
    const run = (input: T) => async () => {
        for (let time = 0; time < repeat; time++) await work(input);
    };
    await run(small)();
    await run(large)();
    let fastSmall = Number.POSITIVE_INFINITY;
    let fastLarge = Number.POSITIVE_INFINITY;
    for (let turn = 0; turn < 7; turn++) {
        fastSmall = Math.min(fastSmall, await time(run(small)));
        fastLarge = Math.min(fastLarge, await time(run(large)));
    }
    return fastLarge / fastSmall;
}
