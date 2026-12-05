import { svg } from "../../terminal.ts";

test("lines are escaped and coloured by kind", () => {
    const drawn = svg([
        "$ npx lintero",
        "error: a.ts:1:1 x: <b> & c",
        "formatted: a.ts",
    ]);
    expect(drawn).toContain(
        '<tspan fill="#4e9a06" font-weight="bold">aljazmc@debian</tspan>:<tspan fill="#3465a4" font-weight="bold">~/project</tspan>$ npx lintero</text>',
    );
    expect(drawn).toContain(
        'fill="#cc0000">error: a.ts:1:1 x: &lt;b&gt; &amp; c</text>',
    );
    expect(drawn).toContain('fill="#06989a">formatted: a.ts</text>');
});
