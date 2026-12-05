import Collector from "../../../src/collector.ts";

test("tests cannot be declared while tests run", () => {
    const collector = new Collector();
    collector.close();
    expect(() => collector.test("late", () => {})).toThrow("while tests run");
});
