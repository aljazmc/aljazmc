import { duration, size } from "../../benchmark.ts";

test("times and sizes read as people write them", () => {
    expect(duration(183.4)).toBe("183 ms");
    expect(duration(1720)).toBe("1.72 s");
    expect(size(900)).toBe("900 kB");
    expect(size(1434)).toBe("1.4 MB");
});
