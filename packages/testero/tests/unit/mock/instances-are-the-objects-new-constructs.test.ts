import Mocks from "../../../src/mock.ts";

test("instances are the objects new constructs", () => {
    const Point = Mocks.fn(function (this: { x: number }, x: number) {
        this.x = x;
    });
    const point = new Point(1);
    expect(point).toEqual({ x: 1 });
    expect(Point.mock.instances[0]).toBe(point);
    expect(Point.mock.contexts[0]).toBe(point);

    class Shape {
        readonly sides = 3;
    }
    const Mocked = Mocks.fn().mockImplementation(Shape);
    const shape = new Mocked();
    expect(shape.sides).toBe(3);
    expect(Mocked.mock.instances[0]).toBe(shape);

    const Empty = Mocks.fn();
    const empty = new Empty();
    expect(Empty.mock.instances[0]).toBe(empty);
});
