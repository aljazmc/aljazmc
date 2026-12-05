import Equality from "../../../../src/expect/equality.ts";
import Format from "../../../../src/expect/format.ts";

test("buffers compare by their bytes, URLs by their href", () => {
    const buffer = (...bytes: number[]) => new Uint8Array(bytes).buffer;
    expect(Equality.equals(buffer(1, 2), buffer(1, 2))).toBe(true);
    expect(Equality.equals(buffer(1), buffer(2))).toBe(false);
    expect(Equality.equals(buffer(1), buffer(1, 0))).toBe(false);
    expect(
        Equality.equals(new DataView(buffer(1)), new DataView(buffer(1))),
    ).toBe(true);
    expect(
        Equality.equals(new DataView(buffer(1)), new DataView(buffer(2))),
    ).toBe(false);
    // a view compares only its own window of the buffer
    expect(
        Equality.equals(
            new DataView(buffer(9, 1), 1),
            new DataView(buffer(8, 1), 1),
        ),
    ).toBe(true);
    expect(Equality.equals(new URL("http://a/"), new URL("http://a/"))).toBe(
        true,
    );
    expect(Equality.equals(new URL("http://a/"), new URL("http://b/"))).toBe(
        false,
    );
    expect(Format.inline(buffer(1, 2))).toBe("ArrayBuffer [1, 2]");
    expect(Format.inline(new DataView(buffer(3)))).toBe("DataView [3]");
    expect(Format.inline(new URL("http://a/"))).toBe('URL "http://a/"');
});
