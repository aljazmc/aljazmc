/**
 * The performance tests time work, which other tests beside them would
 * slow, so they run on their own, with PERFORMANCE=1, and only then.
 */
const performance = Boolean(process.env.PERFORMANCE);

/** Runs this project's tests. */
export default {
    ignore: [
        ".cache",
        ".git",
        ".yarn",
        "coverage",
        "node_modules",
        "packages/*/bin",
        "shared/*/bin",
    ],
    rules: {
        testMatch: performance
            ? ["**/tests/performance/**/*.test.ts"]
            : ["**/tests/**/*.test.ts", "!**/tests/performance/**"],
        clearMocks: true,
        collectCoverageFrom: [
            "packages/*/src/**/*.ts",
            "shared/*/src/**/*.ts",
            "!**/main.ts",
            "!**/index.ts",
            "!packages/*/src/config.ts",
            "!packages/formatero/src/rules.ts",
            "!packages/formatero/src/tokens/token.ts",
        ],
    },
};
