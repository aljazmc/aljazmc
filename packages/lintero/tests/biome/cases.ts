/**
 * The cases of Biome 2.6.6 compatibility: examples and edge cases of the
 * rules and of organized imports. What Biome reports for them is in
 * `biome-2.6.6.json`, recorded by `yarn record:lintero`; `tests/unit/biome/`
 * lints them with lintero against it.
 */

/** Examples and edge cases, lintero must report what Biome reports. */
export const cases: {
    rule: string;
    file: string;
    options?: object;
    /** Other files of the project, like `turbo.json` or imported modules. */
    files?: Record<string, string>;
    source: string;
}[] = [
    {
        rule: "a11y/noAccessKey",
        file: "a.jsx",
        source: '<input type="submit" accessKey="s" value="Submit" />\n',
    },
    {
        rule: "a11y/noAccessKey",
        file: "a.jsx",
        source: '<a href="https://webaim.org/" accessKey="w">WebAIM.org</a>\n',
    },
    {
        rule: "a11y/noAccessKey",
        file: "a.jsx",
        source: '<button accessKey="n">Next</button>\n',
    },
    {
        rule: "a11y/noAmbiguousAnchorText",
        file: "a.jsx",
        source: "const Invalid = () => <a>learn more</a>;\n",
    },
    {
        rule: "a11y/noAmbiguousAnchorText",
        file: "a.jsx",
        source: "const Valid = () => <a>documentation</a>;\n",
    },
    {
        rule: "a11y/noAmbiguousAnchorText",
        file: "a.jsx",
        options: { words: ["click this"] },
        source: "const Invalid = () => <a>click this</a>;\n",
    },
    {
        rule: "a11y/noAmbiguousAnchorText",
        file: "a.jsx",
        source: '<a>here</a>;\n<a>Click Here</a>;\n<a>click here!</a>;\n<a>click  here</a>;\n<a> learn more </a>;\n<a>learn more.</a>;\n<a>a link</a>;\n<a>link</a>;\n<a>{"here"}</a>;\n<a><span>here</span></a>;\n<a><span>click</span> here</a>;\n<a aria-label="here">docs</a>;\n<a aria-label="docs">here</a>;\n<a>here <img alt="docs" /></a>;\n<a><img alt="here" /></a>;\n<a>here<span aria-hidden="true">x</span></a>;\n<a>{x}</a>;\n<A>here</A>;\n<Link>here</Link>;\n<a>click here?</a>;\n<a>here,</a>;\n<a>"here"</a>;\n<a>click-here</a>;\n<a>\n  here\n</a>;\n',
    },
    {
        rule: "a11y/noAriaHiddenOnFocusable",
        file: "a.jsx",
        source: '<div aria-hidden="true" tabIndex="0" />\n',
    },
    {
        rule: "a11y/noAriaHiddenOnFocusable",
        file: "a.jsx",
        source: '<a href="/" aria-hidden="true" />\n',
    },
    {
        rule: "a11y/noAriaHiddenOnFocusable",
        file: "a.jsx",
        source: '<button aria-hidden="true" tabIndex="-1" />\n',
    },
    {
        rule: "a11y/noAriaHiddenOnFocusable",
        file: "a.jsx",
        source: '<button aria-hidden="true" tabIndex={-1} />\n',
    },
    {
        rule: "a11y/noAriaHiddenOnFocusable",
        file: "a.jsx",
        source: '<div aria-hidden="true"><a href="#"></a></div>\n',
    },
    {
        rule: "a11y/noAriaHiddenOnFocusable",
        file: "a.jsx",
        source: '<input aria-hidden="true" />;\n<input type="hidden" aria-hidden="true" />;\n<div aria-hidden={true} tabIndex={0} />;\n<div aria-hidden="false" tabIndex="0" />;\n',
    },
    {
        rule: "a11y/noAriaUnsupportedElements",
        file: "a.jsx",
        source: '<meta charset="UTF-8" role="meta" />\n',
    },
    {
        rule: "a11y/noAriaUnsupportedElements",
        file: "a.jsx",
        source: '<html aria-required="true" />\n',
    },
    {
        rule: "a11y/noAriaUnsupportedElements",
        file: "a.jsx",
        source: '<meta charset="UTF-8" />\n',
    },
    {
        rule: "a11y/noAriaUnsupportedElements",
        file: "a.jsx",
        source: "<html></html>\n",
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: "<input autoFocus />\n",
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: '<input autoFocus="true" />\n',
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: '<input autoFocus={"false"} />\n',
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: "<input autoFocus={undefined} />\n",
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: "<input />\n",
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: "<div />\n",
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: "<button />\n",
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: "// `autoFocus` prop in user created component is valid\n<MyComponent autoFocus={true} />\n",
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: "// `autoFocus` prop in element has `popover` attribute is valid\n<div popover><input autoFocus /></div>\n",
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.jsx",
        source: "// `autoFocus` prop in `dialog` is valid\n<dialog><input autoFocus /></dialog>\n",
    },
    {
        rule: "a11y/noDistractingElements",
        file: "a.jsx",
        source: "<marquee />\n",
    },
    {
        rule: "a11y/noDistractingElements",
        file: "a.jsx",
        source: "<blink />\n",
    },
    {
        rule: "a11y/noDistractingElements",
        file: "a.jsx",
        source: "<div />\n",
    },
    {
        rule: "a11y/noHeaderScope",
        file: "a.jsx",
        source: "<div scope={scope} />\n",
    },
    {
        rule: "a11y/noHeaderScope",
        file: "a.jsx",
        source: '<div scope="col" />\n',
    },
    {
        rule: "a11y/noHeaderScope",
        file: "a.jsx",
        source: "<th scope={scope}></th>\n",
    },
    {
        rule: "a11y/noHeaderScope",
        file: "a.jsx",
        source: '<th scope="col"></th>\n',
    },
    {
        rule: "a11y/noHeaderScope",
        file: "a.jsx",
        source: '<td scope="row" />;\n<Foo scope="row" />;\n',
    },
    {
        rule: "a11y/noInteractiveElementToNoninteractiveRole",
        file: "a.jsx",
        source: '<input role="img" />;\n',
    },
    {
        rule: "a11y/noInteractiveElementToNoninteractiveRole",
        file: "a.jsx",
        source: '<input role="button" />;\n',
    },
    {
        rule: "a11y/noInteractiveElementToNoninteractiveRole",
        file: "a.jsx",
        source: '<canvas role="img" />;\n',
    },
    {
        rule: "a11y/noInteractiveElementToNoninteractiveRole",
        file: "a.jsx",
        source: '<>\n    <my-button role="img" />\n</>;\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.jsx",
        source: '<label for="js_id" />;\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.jsx",
        source: '<label for="js_id"><input /></label>;\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.jsx",
        source: '<label htmlFor="js_id" />;\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.jsx",
        source: '<label htmlFor="js_id"><input /></label>;\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.jsx",
        source: "<label>A label</label>;\n",
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.jsx",
        source: "<div><label /><input /></div>;\n",
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.jsx",
        source: '<label for="js_id" aria-label="A label" />;\n<label for="js_id" aria-labelledby="A label" />;\n<label htmlFor="js_id" aria-label="A label" />;\n<label htmlFor="js_id" aria-labelledby="A label" />;\n<label>A label<input /></label>;\n<label>A label<textarea /></label>;\n<label><img alt="A label" /><input /></label>;\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.jsx",
        source: '<label for="a">Name</label>;\n<label htmlFor="a">Name</label>;\n<label>Name<input /></label>;\n<label>Name<meter /></label>;\n<label>Name<output /></label>;\n<label>Name<progress /></label>;\n<label>Name<select /></label>;\n<label>Name<textarea /></label>;\n<label>Name<button /></label>;\n<label>Name<div><input /></div></label>;\n<label><input /></label>;\n<label>{name}<input /></label>;\n<label aria-label="x"><input /></label>;\n<label for="a">{name}</label>;\n<label for="a"><span>Name</span></label>;\n<label for="a"><img alt="Name" /></label>;\n<label for="a"><img alt="" /></label>;\n<label for="a"> </label>;\n<label for={a}>Name</label>;\n<label for>Name</label>;\n<label {...p}>Name</label>;\n<label for="a" {...p} />;\n<label for="a" aria-hidden="true">Name</label>;\n<label for="a"><span aria-hidden="true">Name</span></label>;\n<label for="a"><Trans>Name</Trans></label>;\n<Label for="a" />;\n<label for="a" alt="Name" />;\n<label for="a" title="Name" />;\n<label>Name<Input /></label>;\n<label>Name<input type="hidden" /></label>;\n<label>Name{input}</label>;\n<label for="a">{"Name"}</label>;\n<label for="a">{`Name`}</label>;\n<label for="a"><>Name</></label>;\n',
    },
    {
        rule: "a11y/noNoninteractiveElementToInteractiveRole",
        file: "a.jsx",
        source: '<h1 role="button">Some text</h1>\n',
    },
    {
        rule: "a11y/noNoninteractiveElementToInteractiveRole",
        file: "a.jsx",
        source: '<span role="button">Some text</span>\n',
    },
    {
        rule: "a11y/noNoninteractiveTabindex",
        file: "a.jsx",
        source: '<div tabIndex="0" />\n',
    },
    {
        rule: "a11y/noNoninteractiveTabindex",
        file: "a.jsx",
        source: '<div role="article" tabIndex="0" />\n',
    },
    {
        rule: "a11y/noNoninteractiveTabindex",
        file: "a.jsx",
        source: '<article tabIndex="0" />\n',
    },
    {
        rule: "a11y/noNoninteractiveTabindex",
        file: "a.jsx",
        source: "<div />\n",
    },
    {
        rule: "a11y/noNoninteractiveTabindex",
        file: "a.jsx",
        source: "<MyButton tabIndex={0} />\n",
    },
    {
        rule: "a11y/noNoninteractiveTabindex",
        file: "a.jsx",
        source: '<article tabIndex="-1" />\n',
    },
    {
        rule: "a11y/noPositiveTabindex",
        file: "a.jsx",
        source: "<div tabIndex={1}>foo</div>\n",
    },
    {
        rule: "a11y/noPositiveTabindex",
        file: "a.jsx",
        source: '<div tabIndex={"1"} />\n',
    },
    {
        rule: "a11y/noPositiveTabindex",
        file: "a.js",
        source: 'React.createElement("div", { tabIndex: 1 })\n',
    },
    {
        rule: "a11y/noPositiveTabindex",
        file: "a.jsx",
        source: '<div tabIndex="0" />\n',
    },
    {
        rule: "a11y/noPositiveTabindex",
        file: "a.js",
        source: 'React.createElement("div", { tabIndex: -1 })\n',
    },
    {
        rule: "a11y/noRedundantAlt",
        file: "a.jsx",
        source: '<img src="src" alt="photo content" />;\n',
    },
    {
        rule: "a11y/noRedundantAlt",
        file: "a.jsx",
        source: "<img alt={`picture doing ${things}`} {...this.props} />;\n",
    },
    {
        rule: "a11y/noRedundantAlt",
        file: "a.jsx",
        source: '<img alt="picture of cool person" aria-hidden={false} />;\n',
    },
    {
        rule: "a11y/noRedundantAlt",
        file: "a.jsx",
        source: '<>\n\t<img src="src" alt="alt" />\n\t<img src="src" alt={photo} />\n\t<img src="bar" aria-hidden alt="Picture of me taking a photo of an image" />\n</>\n',
    },
    {
        rule: "a11y/noRedundantAlt",
        file: "a.jsx",
        source: '<img alt="My image" />;\n<img alt="images of" />;\n<img alt="Photograph" />;\n<img alt="photo" aria-hidden="true" />;\n<Img alt="photo" />;\n',
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.jsx",
        source: "<article role='article'></article>\n",
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.jsx",
        source: "<button role='button'></button>\n",
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.jsx",
        source: "<h1 role='heading' aria-level='1'>title</h1>\n",
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.jsx",
        source: "<article role='presentation'></article>\n",
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.jsx",
        source: "<Button role='button'></Button>\n",
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.jsx",
        source: "<span></span>\n",
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.jsx",
        options: { ignoreElements: ["button"] },
        source: "<button role='button'></button>\n",
    },
    {
        rule: "a11y/noStaticElementInteractions",
        file: "a.jsx",
        source: "<div onClick={() => {}}></div>;\n",
    },
    {
        rule: "a11y/noStaticElementInteractions",
        file: "a.jsx",
        source: "<span onClick={() => {}}></span>;\n",
    },
    {
        rule: "a11y/noStaticElementInteractions",
        file: "a.jsx",
        source: "<a onClick={() => {}}></a>\n",
    },
    {
        rule: "a11y/noStaticElementInteractions",
        file: "a.jsx",
        source: '<>\n    <div role="button" onClick={() => {}}></div>\n    <span role="scrollbar" onClick={() => {}}></span>\n    <a href="http://example.com" onClick={() => {}}></a>\n</>\n',
    },
    {
        rule: "a11y/noStaticElementInteractions",
        file: "a.jsx",
        source: "<TestComponent onClick={doFoo} />\n",
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: "<svg>foo</svg>\n",
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: "<svg>\n    <title></title>\n    <circle />\n</svg>\n",
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: "<svg>foo</svg>\n",
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: "<svg>\n    <rect />\n    <rect />\n    <g>\n        <title>foo</title>\n        <circle />\n        <circle />\n    </g>\n</svg>\n",
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: '<svg role="graphics-symbol"><rect /></svg>\n',
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: "<svg>\n    <title>Pass</title>\n    <circle />\n</svg>\n",
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: '<svg role="img" aria-labelledby="title">\n    <span id="title">Pass</span>\n</svg>\n',
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: '<svg role="img" aria-label="title">\n    <span id="title">Pass</span>\n</svg>\n',
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: '<svg role="graphics-symbol">\n    <title>Pass</title>\n    <rect />\n</svg>\n',
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: '<svg aria-hidden="true"><rect /></svg>\n',
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: "<svg aria-hidden><rect /></svg>\n",
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: '<svg role="img" aria-label="">\n    <span id="">Pass</span>\n</svg>\n',
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: '<svg role="presentation">foo</svg>\n',
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.jsx",
        source: '<svg><title>{name}</title></svg>;\n<svg role="img" />;\n<svg role="none" />;\n<svg {...p} />;\n',
    },
    {
        rule: "a11y/useAltText",
        file: "a.jsx",
        source: '<img src="image.png" />\n',
    },
    {
        rule: "a11y/useAltText",
        file: "a.jsx",
        source: '<input type="image" src="image.png" />\n',
    },
    {
        rule: "a11y/useAltText",
        file: "a.jsx",
        source: '<img src="image.png" alt="image alt" />\n',
    },
    {
        rule: "a11y/useAltText",
        file: "a.jsx",
        source: '<input type="image" src="image.png" alt="alt text" />\n',
    },
    {
        rule: "a11y/useAltText",
        file: "a.jsx",
        source: '<input type="image" src="image.png" aria-label="alt text" />\n',
    },
    {
        rule: "a11y/useAltText",
        file: "a.jsx",
        source: '<input type="image" src="image.png" aria-labelledby="someId" />\n',
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: "<a />\n",
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: "<a></a>\n",
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: "<a>    </a>\n",
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: "<a aria-hidden>content</a>\n",
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: '<a><span aria-hidden="true">content</span></a>\n',
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: "<a>content</a>\n",
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: 'function html() {\n    return { __html: "foo" }\n}\n<a dangerouslySetInnerHTML={html()} />\n',
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: "<a><TextWrapper aria-hidden={true} />content</a>\n",
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: '<a><div aria-hidden="true"></div>content</a>\n',
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: '<Button render={<a href="/home" aria-label="Home" />}>Home</Button>\n',
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.jsx",
        source: '<a>{label}</a>;\n<a><img alt="x" /></a>;\n<a children="x" />;\n',
    },
    {
        rule: "a11y/useAriaActivedescendantWithTabindex",
        file: "a.jsx",
        source: "<div aria-activedescendant={someID} />\n",
    },
    {
        rule: "a11y/useAriaActivedescendantWithTabindex",
        file: "a.jsx",
        source: "<div aria-activedescendant={someID} tabIndex={0} />\n",
    },
    {
        rule: "a11y/useAriaActivedescendantWithTabindex",
        file: "a.jsx",
        source: "<input aria-activedescendant={someID} />\n",
    },
    {
        rule: "a11y/useAriaPropsForRole",
        file: "a.jsx",
        source: '<span role="checkbox"></span>\n',
    },
    {
        rule: "a11y/useAriaPropsForRole",
        file: "a.jsx",
        source: '<span role="heading"></span>\n',
    },
    {
        rule: "a11y/useAriaPropsForRole",
        file: "a.jsx",
        source: '<span role="checkbox" aria-checked="true"></span>\n',
    },
    {
        rule: "a11y/useAriaPropsForRole",
        file: "a.jsx",
        source: '<span role="heading" aria-level="1"></span>\n',
    },
    {
        rule: "a11y/useAriaPropsSupportedByRole",
        file: "a.jsx",
        source: '<a href="#" aria-checked />\n',
    },
    {
        rule: "a11y/useAriaPropsSupportedByRole",
        file: "a.jsx",
        source: '<img alt="foobar" aria-checked />\n',
    },
    {
        rule: "a11y/useAriaPropsSupportedByRole",
        file: "a.jsx",
        source: '<>\n    <a href="#" aria-expanded />\n    <img alt="foobar" aria-hidden />\n    <div role="heading" aria-level="1" />\n</>\n',
    },
    {
        rule: "a11y/useButtonType",
        file: "a.jsx",
        source: "<button>Do something</button>\n",
    },
    {
        rule: "a11y/useButtonType",
        file: "a.jsx",
        source: '<button type="incorrectType">Do something</button>\n',
    },
    {
        rule: "a11y/useButtonType",
        file: "a.js",
        source: "React.createElement('button');\n",
    },
    {
        rule: "a11y/useButtonType",
        file: "a.jsx",
        source: '<>\n    <button type="button">Do something</button>\n    <button type={buttonType}>Do something</button>\n</>\n',
    },
    {
        rule: "a11y/useFocusableInteractive",
        file: "a.jsx",
        source: '<div role="button" />\n',
    },
    {
        rule: "a11y/useFocusableInteractive",
        file: "a.jsx",
        source: '<div role="tab" />\n',
    },
    {
        rule: "a11y/useFocusableInteractive",
        file: "a.jsx",
        source: '<div role="button" tabIndex={0} />\n',
    },
    {
        rule: "a11y/useFocusableInteractive",
        file: "a.jsx",
        source: "<div />\n",
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: "<h1 />\n",
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: "<h1><div aria-hidden /></h1>\n",
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: '<h1 aria-label="Screen reader content" aria-hidden>invisible content</h1>\n',
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: "<h1></h1>\n",
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: "<h1>heading</h1>\n",
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: '<h1><div aria-hidden="true"></div>visible content</h1>\n',
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: '<h1 aria-label="Screen reader content"><div aria-hidden="true">invisible content</div></h1>\n',
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: '<h1 dangerouslySetInnerHTML={{ __html: "heading" }} />\n',
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: "<h1><div aria-hidden />visible content</h1>\n",
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.jsx",
        source: '<h2>{title}</h2>;\n<h3><Trans /></h3>;\n<h4 children="x" />;\n',
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.jsx",
        source: "<html></html>\n",
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.jsx",
        source: '<html lang={""}></html>\n',
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.jsx",
        source: "<html lang={null}></html>\n",
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.jsx",
        source: "<html lang={undefined}></html>\n",
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.jsx",
        source: "<html lang={true}></html>\n",
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.jsx",
        source: '<html lang="en"></html>\n',
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.jsx",
        source: "<html lang={language}></html>\n",
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.jsx",
        source: "<html {...props}></html>\n",
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.jsx",
        source: '<html lang={""} {...props}></html>\n',
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.jsx",
        source: " <iframe />\n",
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.jsx",
        source: "<iframe></iframe>\n",
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.jsx",
        source: '<iframe title="" />\n',
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.jsx",
        source: '<iframe title={""} />\n',
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.jsx",
        source: "<iframe title={undefined} />\n",
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.jsx",
        source: "<iframe title={false} />\n",
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.jsx",
        source: "<iframe title={true} />\n",
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.jsx",
        source: "<iframe title={42} />\n",
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.jsx",
        source: '<>\n  <iframe title="This is a unique title" />\n  <iframe title={uniqueTitle} />\n  <iframe {...props} />\n</>\n',
    },
    {
        rule: "a11y/useKeyWithClickEvents",
        file: "a.jsx",
        source: "<div onClick={() => {}} />\n",
    },
    {
        rule: "a11y/useKeyWithClickEvents",
        file: "a.jsx",
        source: "<div onClick={() => {}} onKeyDown={handleKeyDown} />\n",
    },
    {
        rule: "a11y/useKeyWithClickEvents",
        file: "a.jsx",
        source: "<div onClick={() => {}} onKeyUp={handleKeyUp} />\n",
    },
    {
        rule: "a11y/useKeyWithClickEvents",
        file: "a.jsx",
        source: "<div onClick={() => {}} onKeyPress={handleKeyPress} />\n",
    },
    {
        rule: "a11y/useKeyWithClickEvents",
        file: "a.jsx",
        source: "// this rule doesn't apply to user created component\n<MyComponent onClick={() => {}} />\n",
    },
    {
        rule: "a11y/useKeyWithClickEvents",
        file: "a.jsx",
        source: '<button onClick={() => console.log("test")}>Submit</button>\n',
    },
    {
        rule: "a11y/useKeyWithClickEvents",
        file: "a.jsx",
        source: '<div onClick={f} {...p} />;\n<input onClick={f} />;\n<a onClick={f}>x</a>;\n<span onClick={f} aria-hidden />;\n<span onClick={f} role="button" />;\n<div onClick={f} role="presentation" />;\n',
    },
    {
        rule: "a11y/useKeyWithMouseEvents",
        file: "a.jsx",
        source: "<div onMouseOver={() => {}} />\n",
    },
    {
        rule: "a11y/useKeyWithMouseEvents",
        file: "a.jsx",
        source: "<div onMouseOut={() => {}} />\n",
    },
    {
        rule: "a11y/useKeyWithMouseEvents",
        file: "a.jsx",
        source: "<>\n  <div onMouseOver={() => {}} onFocus={() => {}} />\n  <div onMouseOut={() => {}} onBlur={() => {}} />\n  <div onMouseOver={() => {}} {...otherProps} />\n  <div onMouseOut={() => {}} {...otherProps} />\n  <div onMouseOver={() => {}} onFocus={() => {}} {...otherProps} />\n  <div onMouseOut={() => {}} onBlur={() => {}} {...otherProps} />\n</>\n",
    },
    {
        rule: "a11y/useMediaCaption",
        file: "a.jsx",
        source: "\t<video />\n",
    },
    {
        rule: "a11y/useMediaCaption",
        file: "a.jsx",
        source: "\t<audio>child</audio>\n",
    },
    {
        rule: "a11y/useMediaCaption",
        file: "a.jsx",
        source: '\t<audio>\n\t\t<track kind="captions" {...props} />\n\t</audio>\n',
    },
    {
        rule: "a11y/useMediaCaption",
        file: "a.jsx",
        source: "\t<video muted {...props}></video>\n",
    },
    {
        rule: "a11y/useMediaCaption",
        file: "a.jsx",
        source: '<video><track kind="subtitles" /></video>;\n<audio muted={false} />;\n',
    },
    {
        rule: "a11y/useSemanticElements",
        file: "a.jsx",
        source: '<div role="checkbox"></div>\n',
    },
    {
        rule: "a11y/useSemanticElements",
        file: "a.jsx",
        source: '<div role="separator"></div>\n',
    },
    {
        rule: "a11y/useSemanticElements",
        file: "a.jsx",
        source: '<div role="checkbox" />\n',
    },
    {
        rule: "a11y/useSemanticElements",
        file: "a.jsx",
        source: '<div role="separator" />\n',
    },
    {
        rule: "a11y/useSemanticElements",
        file: "a.jsx",
        source: '<>\n  <input type="checkbox">label</input>\n  <hr/>\n  <div role="status"></div>\n</>;\n',
    },
    {
        rule: "a11y/useSemanticElements",
        file: "a.jsx",
        source: '<div role="img" aria-label="That cat is so cute">\n  <p>&#x1F408; &#x1F602;</p>\n</div>\n',
    },
    {
        rule: "a11y/useSemanticElements",
        file: "a.jsx",
        source: '<>\n  <nav role="navigation"></nav>\n  <footer role="contentinfo"></footer>\n</>;\n',
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.jsx",
        source: "<a href={null}>navigate here</a>;\n",
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.jsx",
        source: "<a href={undefined}>navigate here</a>;\n",
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.jsx",
        source: "<a href>navigate here</a>;\n",
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.jsx",
        source: '<a href="javascript:void(0)">navigate here</a>;\n',
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.jsx",
        source: "<a onClick={something}>navigate here</a>;\n",
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.jsx",
        source: '<a href="https://example.com" onClick={something}>navigate here</a>;\n<a href={`https://www.javascript.com`}>navigate here</a>;\n<a href={somewhere}>navigate here</a>;\n<a {...spread}>navigate here</a>;\n',
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.jsx",
        source: '<a href="#">x</a>;\n<a href="#" onClick={f}>x</a>;\n<a href="">x</a>;\n<a href={""}>x</a>;\n<a>x</a>;\n<a href="#top">x</a>;\n<a href="JavaScript:alert(1)">x</a>;\n<a href={`javascript:x`}>x</a>;\n<a href="  javascript:x">x</a>;\n<a href=" # ">x</a>;\n',
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.jsx",
        source: '<a onClick={f} href={undefined}>x</a>;\n<A href="#">x</A>;\n<a.b href="#">x</a.b>;\n<a href="#" {...p}>x</a>;\n<a {...p} onClick={f}>x</a>;\n<a href={void 0}>x</a>;\n<a href={0}>x</a>;\n<a href={false}>x</a>;\n<a onKeyDown={f}>x</a>;\n',
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.jsx",
        source: '<a href={-1}>x</a>;\n<a href={1n}>x</a>;\n<a href={/x/}>x</a>;\n<a href={(null)}>x</a>;\n<a href="/" href="#">x</a>;\n<a href="#" href="/">x</a>;\n<a onClick={f} onClick={g}>x</a>;\n<a href="jav&#x61;script:x">x</a>;\n<a href={"\\u0023"}>x</a>;\n<div><a /></div>;\n<a onClick>x</a>;\n',
    },
    {
        rule: "a11y/useValidAriaProps",
        file: "a.jsx",
        source: '<input className="" aria-labell="" />\n',
    },
    {
        rule: "a11y/useValidAriaProps",
        file: "a.jsx",
        source: '<div aria-lorem="foobar" />;\n',
    },
    {
        rule: "a11y/useValidAriaProps",
        file: "a.jsx",
        source: '<input aria-label="Search" />\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.jsx",
        source: '<div role="datepicker"></div>\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.jsx",
        source: '<div role="range"></div>\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.jsx",
        source: '<div role=""></div>\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.jsx",
        source: '<Foo role="foo"></Foo>\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.jsx",
        source: '<>\n  <div role="button"></div>\n  <div role={role}></div>\n  <div></div>\n</>\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.jsx",
        options: { allowInvalidRoles: ["datepicker"] },
        source: '<div role="datepicker"></div>\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.jsx",
        options: { ignoreNonDom: true },
        source: '<Datepicker role="foo"></Datepicker>\n',
    },
    {
        rule: "a11y/useValidAriaValues",
        file: "a.jsx",
        source: '<span role="checkbox" aria-checked="test">some text</span>\n',
    },
    {
        rule: "a11y/useValidAriaValues",
        file: "a.jsx",
        source: '<span aria-labelledby="">some text</span>\n',
    },
    {
        rule: "a11y/useValidAriaValues",
        file: "a.jsx",
        source: '<span aria-valuemax="hey">some text</span>\n',
    },
    {
        rule: "a11y/useValidAriaValues",
        file: "a.jsx",
        source: '<span aria-orientation="hey">some text</span>\n',
    },
    {
        rule: "a11y/useValidAriaValues",
        file: "a.jsx",
        source: '<>\n    <span role="checkbox" aria-checked={checked} >some text</span>\n    <span aria-labelledby="fooId barId" >some text</span>\n</>\n',
    },
    {
        rule: "a11y/useValidAutocomplete",
        file: "a.jsx",
        source: '<input type="text" autocomplete="incorrect" />\n',
    },
    {
        rule: "a11y/useValidAutocomplete",
        file: "a.jsx",
        source: '<>\n  <input type="text" autocomplete="name" />\n  <MyInput autocomplete="incorrect" />\n</>\n',
    },
    {
        rule: "a11y/useValidAutocomplete",
        file: "a.jsx",
        source: '<input autocomplete="incorrect" />;\n<input autocomplete="name" />;\n<input autocomplete="on" />;\n<input autocomplete="off" />;\n<input autocomplete="shipping street-address" />;\n<input autocomplete="section-blue shipping street-address" />;\n<input autocomplete="billing email" />;\n<input autocomplete="home email" />;\n<input autocomplete="work tel" />;\n<input autocomplete="email webauthn" />;\n<input autocomplete="NAME" />;\n<input autocomplete="" />;\n<input autocomplete={"incorrect"} />;\n<input autocomplete={x} />;\n<input autoComplete="incorrect" />;\n<textarea autocomplete="incorrect" />;\n<select autocomplete="incorrect" />;\n<form autocomplete="incorrect" />;\n<Input autocomplete="incorrect" />;\n<input autocomplete="name email" />;\n<input autocomplete="shipping" />;\n<input autocomplete="tel-national" />;\n<input autocomplete="cc-number" />;\n<input autocomplete="one-time-code" />;\n<input autocomplete="username" />;\n<input autocomplete="new-password current-password" />;\n<input type="hidden" autocomplete="incorrect" />;\n<input autocomplete="  name  " />;\n<input autocomplete="bday-day" />;\n<input autocomplete="impp" />;\n<input autocomplete="home tel" />;\n<input autocomplete="mobile tel" />;\n<input autocomplete="fax tel" />;\n<input autocomplete="pager tel" />;\n<input autocomplete="home name" />;\n',
    },
    {
        rule: "a11y/useValidLang",
        file: "a.jsx",
        source: '<html lang="lorem" />\n',
    },
    {
        rule: "a11y/useValidLang",
        file: "a.jsx",
        source: '<html lang="en-babab" />\n',
    },
    {
        rule: "a11y/useValidLang",
        file: "a.jsx",
        source: '<html lang="en-GB-typo" />\n',
    },
    {
        rule: "a11y/useValidLang",
        file: "a.jsx",
        source: '<Html lang="en-babab" />\n',
    },
    {
        rule: "a11y/useValidLang",
        file: "a.jsx",
        source: '<div lang="lorem" />;\n<span lang="xx" />;\n<html lang={"xx"} />;\n<html lang={`xx`} />;\n<html lang={x} />;\n<html lang />;\n<html lang="" />;\n<html lang="en" lang="xx" />;\n<Foo lang="xx" />;\n<html {...p} lang="xx" />;\n',
    },
    {
        rule: "complexity/noAdjacentSpacesInRegex",
        file: "a.js",
        source: "/   /\n",
    },
    {
        rule: "complexity/noAdjacentSpacesInRegex",
        file: "a.js",
        source: "/foo  */\n",
    },
    {
        rule: "complexity/noAdjacentSpacesInRegex",
        file: "a.js",
        source: "/foo  {2,}bar   {3,5}baz/\n",
    },
    {
        rule: "complexity/noAdjacentSpacesInRegex",
        file: "a.js",
        source: "/foo [ba]r  b(a|z)/\n",
    },
    {
        rule: "complexity/noAdjacentSpacesInRegex",
        file: "a.js",
        source: "/foo {2}bar/\n",
    },
    {
        rule: "complexity/noAdjacentSpacesInRegex",
        file: "a.js",
        source: "/ foo bar baz /\n",
    },
    {
        rule: "complexity/noAdjacentSpacesInRegex",
        file: "a.js",
        source: "/foo bar\tbaz/\n",
    },
    {
        rule: "complexity/noArguments",
        file: "a.js",
        source: "function f() {\n   console.log(arguments);\n}\n",
    },
    {
        rule: "complexity/noArguments",
        file: "a.cjs",
        source: "function f() {\n    let arguments = 1;\n    console.log(arguments);\n}\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "function f<T extends {}>(x: T) {\n    assert(x != null);\n}\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "type NonNullableMyType = MyType & {};\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "// equivalent to `{}`\ntype AnythingNotNullish = NonNullable<unknown>;\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: 'let foo: String = "bar";\n',
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "const bool = true as Boolean;\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: 'let invalidTuple: [string, Number] = ["foo", 12];\n',
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "function badFunction(cb: Function) {\n  cb(12);\n}\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "const notEmpty: {} = {prop: 12};\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: 'const alsoNotAnObj: Object = "foo";\n',
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: 'const foo: string = "bar";\n',
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: 'let tuple: [boolean, string] = [false, "foo"];\n',
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "function betterFunction(cb: (n: number) => string) {\n  return cb(12);\n}\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "type wrapFn<T extends (...args: never) => unknown> = { func: T }\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "const goodObj: object = {foo: 12};\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "type emptyObj = Record<string, never>;\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "declare function foo<T extends {}>(x: T): void;\n",
    },
    {
        rule: "complexity/noBannedTypes",
        file: "a.ts",
        source: "type notNull<T> = T & {};\n",
    },
    {
        rule: "complexity/noCommaOperator",
        file: "a.js",
        source: "const foo = (doSomething(), 0);\n",
    },
    {
        rule: "complexity/noCommaOperator",
        file: "a.js",
        source: "for (; doSomething(), !!test; ) {}\n",
    },
    {
        rule: "complexity/noCommaOperator",
        file: "a.js",
        source: "// Use a semicolon instead.\nlet a, b;\na = 1, b = 2;\n",
    },
    {
        rule: "complexity/noCommaOperator",
        file: "a.js",
        source: "for(a = 0, b = 0; (a + b) < 10; a++, b += 2) {}\n",
    },
    {
        rule: "complexity/noEmptyTypeParameters",
        file: "a.ts",
        source: "interface Foo<> {}\n",
    },
    {
        rule: "complexity/noEmptyTypeParameters",
        file: "a.ts",
        source: "type Bar<> = {};\n",
    },
    {
        rule: "complexity/noEmptyTypeParameters",
        file: "a.ts",
        source: "interface Foo {}\n",
    },
    {
        rule: "complexity/noEmptyTypeParameters",
        file: "a.ts",
        source: "type Foo<T> = {\n bar: T;\n}\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "if (!Boolean(foo)) {\n}\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "while (!!foo) {}\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "let x = 1;\ndo {\n1 + 1;\n} while (Boolean(x));\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "for (; !!foo; ) {}\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "new Boolean(!!x);\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "Boolean(!x);\n!x;\n!!x;\n",
    },
    {
        rule: "complexity/noFlatMapIdentity",
        file: "a.js",
        source: "array.flatMap((arr) => arr);\n",
    },
    {
        rule: "complexity/noFlatMapIdentity",
        file: "a.js",
        source: "array.flatMap((arr) => {return arr});\n",
    },
    {
        rule: "complexity/noFlatMapIdentity",
        file: "a.js",
        source: "array.flatMap((arr) => arr * 2);\n",
    },
    {
        rule: "complexity/noStaticOnlyClass",
        file: "a.js",
        source: "class X {\n  static foo = false;\n  static bar() {};\n}\n",
    },
    {
        rule: "complexity/noStaticOnlyClass",
        file: "a.ts",
        source: "class StaticConstants {\n  static readonly version = 42;\n\n  static isProduction() {\n    return process.env.NODE_ENV === 'production';\n  }\n}\n",
    },
    {
        rule: "complexity/noStaticOnlyClass",
        file: "a.js",
        source: "const X = {\n  foo: false,\n  bar() {}\n};\n",
    },
    {
        rule: "complexity/noStaticOnlyClass",
        file: "a.js",
        source: "export const version = 42;\n\nexport function isProduction() {\n  return process.env.NODE_ENV === 'production';\n}\n\nfunction logHelloWorld() {\n  console.log('Hello, world!');\n}\n",
    },
    {
        rule: "complexity/noStaticOnlyClass",
        file: "a.js",
        source: "class Empty {}\n",
    },
    {
        rule: "complexity/noStaticOnlyClass",
        file: "a.js",
        source: "export class Utilities {\n  static mutableCount = 1;\n  static incrementCount() {\n    Utilities.mutableCount += 1;\n  }\n}\n",
    },
    {
        rule: "complexity/noStaticOnlyClass",
        file: "a.js",
        source: "let mutableCount = 1;\n\nexport function getMutableCount() {\n  return mutableField;\n}\n\nexport function incrementCount() {\n  mutableField += 1;\n}\n",
    },
    {
        rule: "complexity/noThisInStatic",
        file: "a.js",
        source: " class A {\n    static CONSTANT = 0;\n\n    static foo() {\n        this.CONSTANT;\n    }\n }\n",
    },
    {
        rule: "complexity/noThisInStatic",
        file: "a.js",
        source: " class B extends A {\n    static bar() {\n        super.CONSTANT;\n    }\n }\n",
    },
    {
        rule: "complexity/noThisInStatic",
        file: "a.js",
        source: "class B extends A {\n    static ANOTHER_CONSTANT = A.CONSTANT + 1;\n\n    static foo() {\n        A.CONSTANT;\n        B.ANOTHER_CONSTANT;\n    }\n\n    bar() {\n        this.property;\n    }\n}\n",
    },
    {
        rule: "complexity/noThisInStatic",
        file: "a.js",
        source: "class A {\n   static foo() {\n       doSomething()\n   }\n\n   bar() {\n     A.foo()\n   }\n}\n",
    },
    {
        rule: "complexity/noUselessCatch",
        file: "a.js",
        source: "try {\n    doSomething();\n} catch(e) {\n    throw e;\n}\n",
    },
    {
        rule: "complexity/noUselessCatch",
        file: "a.js",
        source: "try {\n    doSomething();\n} catch(e) {\n    throw e;\n} finally {\n    doCleanUp();\n}\n",
    },
    {
        rule: "complexity/noUselessCatch",
        file: "a.js",
        source: "try {\n    doSomething();\n} catch(e) {\n    doSomethingWhenCatch();\n    throw e;\n}\n",
    },
    {
        rule: "complexity/noUselessCatch",
        file: "a.js",
        source: "try {\n    doSomething();\n} catch(e) {\n    handleError(e);\n}\n",
    },
    {
        rule: "complexity/noUselessCatch",
        file: "a.js",
        source: "try {\n    doSomething();\n} finally {\n    doCleanUp();\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.js",
        source: "class A {\n    constructor (a) {}\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.js",
        source: "class B extends A {\n    constructor (a) {\n        super(a);\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.js",
        source: "class C {\n    /**\n     * Documented constructor.\n     */\n    constructor () {}\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.ts",
        source: "class A {\n    protected constructor() {\n        this.prop = 1;\n    }\n}\n\nclass B extends A {\n    // Make the parent constructor public.\n    constructor () {\n        super();\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.js",
        source: "class A {\n    constructor (prop) {\n        this.prop = prop;\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.js",
        source: "class B extends A {\n    constructor () {\n        super(5);\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.ts",
        source: "class C {\n    // Empty constructor with parameter properties are allowed.\n    constructor (private prop: number) {}\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.ts",
        source: "class D {\n  constructor(public arg: number){}\n}\n\nclass F extends D {\n  // constructor with default parameters are allowed.\n  constructor(arg = 4) {\n    super(arg)\n  }\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.ts",
        source: "class Base {\n    constructor(public value: string | number) {}\n}\n\nclass Narrowed extends Base {\n    constructor(value: string) {\n        super(value);\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessConstructor",
        file: "a.ts",
        source: "@Decorator\nclass C {\n    constructor (prop: number) {}\n}\n",
    },
    {
        rule: "complexity/noUselessContinue",
        file: "a.js",
        source: "loop: for (let i = 0; i < 5; i++) {\n  continue loop;\n}\n",
    },
    {
        rule: "complexity/noUselessContinue",
        file: "a.js",
        source: "while (i--) {\n  continue;\n}\n",
    },
    {
        rule: "complexity/noUselessContinue",
        file: "a.js",
        source: "while (1) {\n  continue;\n}\n",
    },
    {
        rule: "complexity/noUselessContinue",
        file: "a.js",
        source: 'for (let i = 0; i < 10; i++) {\n  if (i > 5) {\n    console.log("foo");\n    continue;\n  } else if (i >= 5 && i < 8) {\n    console.log("test");\n  } else {\n    console.log("test");\n  }\n}\n',
    },
    {
        rule: "complexity/noUselessContinue",
        file: "a.js",
        source: "for (let i = 0; i < 9; i++) {\n  continue;\n}\n",
    },
    {
        rule: "complexity/noUselessContinue",
        file: "a.js",
        source: "test2: do {\n\tcontinue test2;\n} while (true);\n",
    },
    {
        rule: "complexity/noUselessContinue",
        file: "a.js",
        source: "while (i) {\n  if (i > 5) {\n    continue;\n  }\n  console.log(i);\n  i--;\n}\n\nloop: while (1) {\n  forLoop: for (let i = 0; i < 5; i++) {\n    if (someCondition) {\n      continue loop;\n    }\n  }\n}\n",
    },
    {
        rule: "complexity/noUselessContinue",
        file: "a.js",
        source: "for (const a of b) {\n    try {\n        f(a);\n    } catch {\n        continue;\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessEmptyExport",
        file: "a.js",
        source: 'import { A } from "module";\nexport {};\n',
    },
    {
        rule: "complexity/noUselessEmptyExport",
        file: "a.js",
        source: "export const A = 0;\nexport {};\n",
    },
    {
        rule: "complexity/noUselessEmptyExport",
        file: "a.js",
        source: "export {};\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "/\\a/;\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "/[\\-]/;\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "/\\^\\d\\b/\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "/[\\b]/\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "/[\\&]/v\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "/\\!/;\n/[\\!]/;\n/\\\"/;\n/[\\\"]/;\n/\\#/;\n/[\\#]/;\n/\\%/;\n/[\\%]/;\n/\\&/;\n/[\\&]/;\n/\\'/;\n/[\\']/;\n/\\,/;\n/[\\,]/;\n/\\-/;\n/[\\-]/;\n/\\:/;\n/[\\:]/;\n/\\;/;\n/[\\;]/;\n/\\</;\n/[\\<]/;\n/\\=/;\n/[\\=]/;\n/\\>/;\n/[\\>]/;\n/\\@/;\n/[\\@]/;\n/\\_/;\n/[\\_]/;\n/\\`/;\n/[\\`]/;\n/\\~/;\n/[\\~]/;\n/\\$/;\n/[\\$]/;\n/\\(/;\n/[\\(]/;\n/\\)/;\n/[\\)]/;\n/\\*/;\n/[\\*]/;\n/\\+/;\n/[\\+]/;\n/\\./;\n/[\\.]/;\n/\\//;\n/[\\/]/;\n/\\?/;\n/[\\?]/;\n/\\[/;\n/[\\[]/;\n/\\\\/;\n/[\\\\]/;\n/\\]/;\n/[\\]]/;\n/\\^/;\n/[\\^]/;\n/\\{/;\n/[\\{]/;\n/\\|/;\n/[\\|]/;\n/\\}/;\n/[\\}]/;\n/\\a/;\n/[\\a]/;\n/\\e/;\n/[\\e]/;\n/\\A/;\n/[\\A]/;\n/\\E/;\n/[\\E]/;\n/\\g/;\n/[\\g]/;\n/\\G/;\n/[\\G]/;\n/\\h/;\n/[\\h]/;\n/\\H/;\n/[\\H]/;\n/\\j/;\n/[\\j]/;\n/\\J/;\n/[\\J]/;\n/\\l/;\n/[\\l]/;\n/\\L/;\n/[\\L]/;\n/\\m/;\n/[\\m]/;\n/\\M/;\n/[\\M]/;\n/\\o/;\n/[\\o]/;\n/\\O/;\n/[\\O]/;\n/\\y/;\n/[\\y]/;\n/\\Y/;\n/[\\Y]/;\n/\\z/;\n/[\\z]/;\n/\\Z/;\n/[\\Z]/;\n/\\0/;\n/[\\0]/;\n/\\1/;\n/[\\1]/;\n/\\8/;\n/[\\8]/;\n/\\9/;\n/[\\9]/;\n/\\b/;\n/[\\b]/;\n/\\B/;\n/[\\B]/;\n/\\d/;\n/[\\d]/;\n/\\D/;\n/[\\D]/;\n/\\s/;\n/[\\s]/;\n/\\S/;\n/[\\S]/;\n/\\w/;\n/[\\w]/;\n/\\W/;\n/[\\W]/;\n/\\f/;\n/[\\f]/;\n/\\n/;\n/[\\n]/;\n/\\r/;\n/[\\r]/;\n/\\t/;\n/[\\t]/;\n/\\v/;\n/[\\v]/;\n/\\c/;\n/[\\c]/;\n/\\x/;\n/[\\x]/;\n/\\u/;\n/[\\u]/;\n/\\k/;\n/[\\k]/;\n/\\//;\n/[\\/]/;\n/\\ /;\n/[\\ ]/;\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "/\\!/u;\n/[\\!]/u;\n/\\\"/u;\n/[\\\"]/u;\n/\\#/u;\n/[\\#]/u;\n/\\%/u;\n/[\\%]/u;\n/\\&/u;\n/[\\&]/u;\n/\\'/u;\n/[\\']/u;\n/\\,/u;\n/[\\,]/u;\n/\\-/u;\n/[\\-]/u;\n/\\:/u;\n/[\\:]/u;\n/\\;/u;\n/[\\;]/u;\n/\\</u;\n/[\\<]/u;\n/\\=/u;\n/[\\=]/u;\n/\\>/u;\n/[\\>]/u;\n/\\@/u;\n/[\\@]/u;\n/\\_/u;\n/[\\_]/u;\n/\\`/u;\n/[\\`]/u;\n/\\~/u;\n/[\\~]/u;\n/\\$/u;\n/[\\$]/u;\n/\\(/u;\n/[\\(]/u;\n/\\)/u;\n/[\\)]/u;\n/\\*/u;\n/[\\*]/u;\n/\\+/u;\n/[\\+]/u;\n/\\./u;\n/[\\.]/u;\n/\\//u;\n/[\\/]/u;\n/\\?/u;\n/[\\?]/u;\n/\\[/u;\n/[\\[]/u;\n/\\\\/u;\n/[\\\\]/u;\n/\\]/u;\n/[\\]]/u;\n/\\^/u;\n/[\\^]/u;\n/\\{/u;\n/[\\{]/u;\n/\\|/u;\n/[\\|]/u;\n/\\}/u;\n/[\\}]/u;\n/\\a/u;\n/[\\a]/u;\n/\\e/u;\n/[\\e]/u;\n/\\A/u;\n/[\\A]/u;\n/\\E/u;\n/[\\E]/u;\n/\\g/u;\n/[\\g]/u;\n/\\G/u;\n/[\\G]/u;\n/\\h/u;\n/[\\h]/u;\n/\\H/u;\n/[\\H]/u;\n/\\j/u;\n/[\\j]/u;\n/\\J/u;\n/[\\J]/u;\n/\\l/u;\n/[\\l]/u;\n/\\L/u;\n/[\\L]/u;\n/\\m/u;\n/[\\m]/u;\n/\\M/u;\n/[\\M]/u;\n/\\o/u;\n/[\\o]/u;\n/\\O/u;\n/[\\O]/u;\n/\\y/u;\n/[\\y]/u;\n/\\Y/u;\n/[\\Y]/u;\n/\\z/u;\n/[\\z]/u;\n/\\Z/u;\n/[\\Z]/u;\n/\\b/u;\n/[\\b]/u;\n/\\B/u;\n/[\\B]/u;\n/\\d/u;\n/[\\d]/u;\n/\\D/u;\n/[\\D]/u;\n/\\s/u;\n/[\\s]/u;\n/\\S/u;\n/[\\S]/u;\n/\\w/u;\n/[\\w]/u;\n/\\W/u;\n/[\\W]/u;\n/\\f/u;\n/[\\f]/u;\n/\\n/u;\n/[\\n]/u;\n/\\r/u;\n/[\\r]/u;\n/\\t/u;\n/[\\t]/u;\n/\\v/u;\n/[\\v]/u;\n/\\//u;\n/[\\/]/u;\n/\\ /u;\n/[\\ ]/u;\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "/\\!/v;\n/[\\!]/v;\n/\\\"/v;\n/[\\\"]/v;\n/\\#/v;\n/[\\#]/v;\n/\\%/v;\n/[\\%]/v;\n/\\&/v;\n/[\\&]/v;\n/\\'/v;\n/[\\']/v;\n/\\,/v;\n/[\\,]/v;\n/\\-/v;\n/[\\-]/v;\n/\\:/v;\n/[\\:]/v;\n/\\;/v;\n/[\\;]/v;\n/\\</v;\n/[\\<]/v;\n/\\=/v;\n/[\\=]/v;\n/\\>/v;\n/[\\>]/v;\n/\\@/v;\n/[\\@]/v;\n/\\_/v;\n/[\\_]/v;\n/\\`/v;\n/[\\`]/v;\n/\\~/v;\n/[\\~]/v;\n/\\$/v;\n/[\\$]/v;\n/\\(/v;\n/[\\(]/v;\n/\\)/v;\n/[\\)]/v;\n/\\*/v;\n/[\\*]/v;\n/\\+/v;\n/[\\+]/v;\n/\\./v;\n/[\\.]/v;\n/\\//v;\n/[\\/]/v;\n/\\?/v;\n/[\\?]/v;\n/\\[/v;\n/[\\[]/v;\n/\\\\/v;\n/[\\\\]/v;\n/\\]/v;\n/[\\]]/v;\n/\\^/v;\n/[\\^]/v;\n/\\{/v;\n/[\\{]/v;\n/\\|/v;\n/[\\|]/v;\n/\\}/v;\n/[\\}]/v;\n/\\a/v;\n/[\\a]/v;\n/\\e/v;\n/[\\e]/v;\n/\\A/v;\n/[\\A]/v;\n/\\E/v;\n/[\\E]/v;\n/\\g/v;\n/[\\g]/v;\n/\\G/v;\n/[\\G]/v;\n/\\h/v;\n/[\\h]/v;\n/\\H/v;\n/[\\H]/v;\n/\\j/v;\n/[\\j]/v;\n/\\J/v;\n/[\\J]/v;\n/\\l/v;\n/[\\l]/v;\n/\\L/v;\n/[\\L]/v;\n/\\m/v;\n/[\\m]/v;\n/\\M/v;\n/[\\M]/v;\n/\\o/v;\n/[\\o]/v;\n/\\O/v;\n/[\\O]/v;\n/\\y/v;\n/[\\y]/v;\n/\\Y/v;\n/[\\Y]/v;\n/\\z/v;\n/[\\z]/v;\n/\\Z/v;\n/[\\Z]/v;\n/\\b/v;\n/[\\b]/v;\n/\\B/v;\n/[\\B]/v;\n/\\d/v;\n/[\\d]/v;\n/\\D/v;\n/[\\D]/v;\n/\\s/v;\n/[\\s]/v;\n/\\S/v;\n/[\\S]/v;\n/\\w/v;\n/[\\w]/v;\n/\\W/v;\n/[\\W]/v;\n/\\f/v;\n/[\\f]/v;\n/\\n/v;\n/[\\n]/v;\n/\\r/v;\n/[\\r]/v;\n/\\t/v;\n/[\\t]/v;\n/\\v/v;\n/[\\v]/v;\n/\\//v;\n/[\\/]/v;\n/\\ /v;\n/[\\ ]/v;\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: '/[a\\-z]/;\n/[\\-a]/;\n/[a\\-]/;\n/[\\^a]/;\n/[a\\^]/;\n/[^\\^]/;\n/[\\]]/;\n/[a-\\z]/;\n/\\-/;\n/a\\-b/;\n/[\\--a]/;\n/[!-\\-]/;\n/(?<a>x)\\k<a>/u;\n/\\k/;\n/\\8/;\n/(a)\\1/;\n/\\$/;\n/[\\$]/;\n/[\\$]/v;\n/[\\&\\&]/v;\n/[a\\&\\&b]/v;\n/[\\--]/v;\n/[\\q{a}]/v;\n/\\p{L}/u;\n/[\\p{L}]/u;\n/\\P{L}/;\n/\\cA/;\n/[\\cA]/;\n/\\x41/;\n/A/;\n/\\u{41}/u;\n/\\./;\n/[.]/;\nnew RegExp("\\\\a");\n"\\a";\n/\\\n/;\n',
    },
    {
        rule: "complexity/noUselessFragments",
        file: "a.jsx",
        source: "<>\n    <>foo</>\n    <SomeComponent />\n</>\n",
    },
    {
        rule: "complexity/noUselessFragments",
        file: "a.jsx",
        source: "<></>\n",
    },
    {
        rule: "complexity/noUselessFragments",
        file: "a.jsx",
        source: "<Component prop={<><div /></>} />\n",
    },
    {
        rule: "complexity/noUselessFragments",
        file: "a.jsx",
        source: "<Component prop={<>{}</>} />\n",
    },
    {
        rule: "complexity/noUselessFragments",
        file: "a.jsx",
        source: "<>\nfoo\n</>\n",
    },
    {
        rule: "complexity/noUselessFragments",
        file: "a.jsx",
        source: "<React.Fragment>\nfoo\n</React.Fragment>\n",
    },
    {
        rule: "complexity/noUselessFragments",
        file: "a.jsx",
        source: "<>\n    <Foo />\n    <Bar />\n</>\n",
    },
    {
        rule: "complexity/noUselessFragments",
        file: "a.jsx",
        source: "<>foo {bar}</>\n",
    },
    {
        rule: "complexity/noUselessLabel",
        file: "a.js",
        source: "loop: while(a) {\n    break loop;\n}\n",
    },
    {
        rule: "complexity/noUselessLabel",
        file: "a.js",
        source: "outer: while(a) {\n    while(b) {\n        break outer;\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessLoneBlockStatements",
        file: "a.js",
        source: "{}\n",
    },
    {
        rule: "complexity/noUselessLoneBlockStatements",
        file: "a.js",
        source: "if (foo) {\n  bar();\n  {\n    baz();\n  }\n}\n",
    },
    {
        rule: "complexity/noUselessLoneBlockStatements",
        file: "a.js",
        source: "while (foo) {\n  bar();\n}\n",
    },
    {
        rule: "complexity/noUselessLoneBlockStatements",
        file: "a.js",
        source: "switch (a) {\n    case 1: {\n        f();\n        break;\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessRename",
        file: "a.js",
        source: 'import { foo as bar } from "baz";\nexport { foo as bar };\nlet { foo: bar } = baz;\n',
    },
    {
        rule: "complexity/noUselessRename",
        file: "a.js",
        source: 'import { foo as foo } from "bar";\n',
    },
    {
        rule: "complexity/noUselessRename",
        file: "a.js",
        source: "export { foo as foo };\n",
    },
    {
        rule: "complexity/noUselessRename",
        file: "a.js",
        source: "let { foo: foo } = bar;\n",
    },
    {
        rule: "complexity/noUselessRename",
        file: "a.js",
        source: 'import { foo as bar } from "baz";\n',
    },
    {
        rule: "complexity/noUselessRename",
        file: "a.js",
        source: "export { foo as bar };\n",
    },
    {
        rule: "complexity/noUselessRename",
        file: "a.js",
        source: "let { foo: bar } = baz;\n",
    },
    {
        rule: "complexity/noUselessStringRaw",
        file: "a.js",
        source: "String.raw`a`;\n",
    },
    {
        rule: "complexity/noUselessStringRaw",
        file: "a.js",
        source: "String.raw`a ${v}`;\n",
    },
    {
        rule: "complexity/noUselessStringRaw",
        file: "a.js",
        source: "String.raw`\\n ${a}`;\n",
    },
    {
        rule: "complexity/noUselessStringRaw",
        file: "a.js",
        source: "String.raw`\\n`;\n",
    },
    {
        rule: "complexity/noUselessSwitchCase",
        file: "a.js",
        source: "switch (foo) {\n    case 0:\n    default:\n        break;\n    case 1:\n        break;\n}\n",
    },
    {
        rule: "complexity/noUselessSwitchCase",
        file: "a.js",
        source: "switch (foo) {\n    default:\n    case 0:\n        break;\n    case 1:\n        break;\n}\n",
    },
    {
        rule: "complexity/noUselessSwitchCase",
        file: "a.js",
        source: "switch (foo) {\n    case 0:\n        break;\n    default:\n        break;\n}\n",
    },
    {
        rule: "complexity/noUselessSwitchCase",
        file: "a.js",
        source: "switch (foo) {\n    case 0:\n        break;\n}\n",
    },
    {
        rule: "complexity/noUselessTernary",
        file: "a.js",
        source: "var a = x ? true : true;\n",
    },
    {
        rule: "complexity/noUselessTernary",
        file: "a.js",
        source: "var a = foo === 1 ? false : true;\n",
    },
    {
        rule: "complexity/noUselessTernary",
        file: "a.js",
        source: "var a = foo + 1 ? false : true;\n",
    },
    {
        rule: "complexity/noUselessTernary",
        file: "a.js",
        source: "var a = foo + 1 ? true : false;\n",
    },
    {
        rule: "complexity/noUselessTernary",
        file: "a.js",
        source: "var a = x === 2 ? 'Yes' : 'No';\n",
    },
    {
        rule: "complexity/noUselessTernary",
        file: "a.js",
        source: "var a = x === 2 ? 'Yes' : false;\n",
    },
    {
        rule: "complexity/noUselessThisAlias",
        file: "a.js",
        source: "class A {\n    method() {\n        const self = this;\n        return () => {\n            return self;\n        }\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessThisAlias",
        file: "a.js",
        source: "class A {\n    method() {\n        const self = this;\n        return function() {\n            this.g();\n            return self;\n        }\n    }\n}\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "interface FooAny<T extends any> {}\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "type BarAny<T extends any> = {};\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "class BazAny<T extends any> {\n}\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "class BazAny {\n  quxAny<U extends any>() {}\n}\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "const QuuxAny = <T extends any>() => {};\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "function QuuzAny<T extends any>() {}\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "interface FooUnknown<T extends unknown> {}\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "type BarUnknown<T extends unknown> = {};\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "class BazUnknown<T extends unknown> {\n}\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "class BazUnknown {\n  quxUnknown<U extends unknown>() {}\n}\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "const QuuxUnknown = <T extends unknown>() => {};\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "function QuuzUnknown<T extends unknown>() {}\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "interface Foo<T> {}\n\ntype Bar<T> = {};\n",
    },
    {
        rule: "complexity/noUselessTypeConstraint",
        file: "a.ts",
        source: "type A<T> = T extends [infer U extends unknown] ? U : never;\n",
    },
    {
        rule: "complexity/noUselessUndefinedInitialization",
        file: "a.js",
        source: "var a = undefined;\n",
    },
    {
        rule: "complexity/noUselessUndefinedInitialization",
        file: "a.js",
        source: "let b = undefined, c = 1, d = 2;\n",
    },
    {
        rule: "complexity/noUselessUndefinedInitialization",
        file: "a.js",
        source: "for (let i = 0; i < 100; i++) {\n\tlet i = undefined;\n}\n",
    },
    {
        rule: "complexity/noUselessUndefinedInitialization",
        file: "a.js",
        source: "let f = /**/undefined/**/ ;\n",
    },
    {
        rule: "complexity/noUselessUndefinedInitialization",
        file: "a.js",
        source: "var a = 1;\n",
    },
    {
        rule: "complexity/noUselessUndefinedInitialization",
        file: "a.js",
        source: "class Foo {\n\tbar = undefined;\n}\n",
    },
    {
        rule: "complexity/noUselessUndefinedInitialization",
        file: "a.js",
        source: "export let x = undefined;\n",
    },
    {
        rule: "complexity/noUselessUndefinedInitialization",
        file: "a.js",
        source: "let y = undefined;\nexport { y };\n",
    },
    {
        rule: "complexity/useArrowFunction",
        file: "a.js",
        source: "const z = function() {\n    return 0;\n}\n",
    },
    {
        rule: "complexity/useArrowFunction",
        file: "a.js",
        source: "const delegatedFetch = async function(url) {\n    return await fetch(url);\n}\n",
    },
    {
        rule: "complexity/useArrowFunction",
        file: "a.js",
        source: "const f = function() {\n    return this.prop;\n}\n",
    },
    {
        rule: "complexity/useArrowFunction",
        file: "a.js",
        source: "const z = function z() {\n    return 0;\n}\n",
    },
    {
        rule: "complexity/useArrowFunction",
        file: "a.js",
        source: "const q = function () {\n    return arguments[0];\n}\n",
    },
    {
        rule: "complexity/useArrowFunction",
        file: "a.ts",
        source: "const z = function(this: A): number {\n    return 0;\n}\n",
    },
    {
        rule: "complexity/useDateNow",
        file: "a.js",
        source: "ga.l = +new Date;\nconst t = new Date().getTime();\n",
    },
    {
        rule: "complexity/useDateNow",
        file: "a.js",
        source: "const foo = new Date().getTime();\n",
    },
    {
        rule: "complexity/useDateNow",
        file: "a.js",
        source: "const foo = new Date().valueOf();\n",
    },
    {
        rule: "complexity/useDateNow",
        file: "a.js",
        source: "const foo = +new Date();\n",
    },
    {
        rule: "complexity/useDateNow",
        file: "a.js",
        source: "const foo = Number(new Date());\n",
    },
    {
        rule: "complexity/useDateNow",
        file: "a.js",
        source: "const foo = new Date() * 2;\n",
    },
    {
        rule: "complexity/useDateNow",
        file: "a.js",
        source: "const foo = Date.now();\n",
    },
    {
        rule: "complexity/useDateNow",
        file: "a.js",
        source: "const foo = Date.now() * 2;\n",
    },
    {
        rule: "complexity/useFlatMap",
        file: "a.js",
        source: 'const array = ["split", "the text", "into words"];\narray.map(sentence => sentence.split(\' \')).flat();\n',
    },
    {
        rule: "complexity/useFlatMap",
        file: "a.js",
        source: 'const array = ["split", "the text", "into words"];\narray.map(sentence => sentence.split(\' \')).flat(1);\n',
    },
    {
        rule: "complexity/useFlatMap",
        file: "a.js",
        source: 'const array = ["split", "the text", "into words"];\narray.map(sentence => sentence.split(\' \')).flat(2);\n',
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex(x => x === 'foo');\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex(x => 'foo' === x);\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex(x => {\n     return x === 'foo';\n});\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findLastIndex(x => 'foo' === x);\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findLastIndex(x => {\n     return x === 'bar';\n});\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findLastIndex(function(x) {\n     return x === 'foo';\n});\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.indexOf('foo');\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex(x => x !== 'foo');\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex((x, index) => x === index);\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex(x => (x === 'foo') && isValid());\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex(x => y === 'foo');\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex(x => y.x === 'foo');\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex(x => {\n    const bar = getBar();\n    return x === bar;\n});\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findIndex(function(x) {\n    const bar = getBar();\n    return x === bar;\n});\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.lastIndexOf('foo');\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findLastIndex(x => x !== 'foo');\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findLastIndex((x, index) => x === index);\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findLastIndex(x => (x === 'foo') && isValid());\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findLastIndex(x => y === 'foo');\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "const index = foo.findLastIndex(x => y.x === 'foo');\n",
    },
    {
        rule: "complexity/useIndexOf",
        file: "a.js",
        source: "a.toString(x => x === 1);\n",
    },
    {
        rule: "complexity/useLiteralKeys",
        file: "a.js",
        source: 'a.b["c"];\n',
    },
    {
        rule: "complexity/useLiteralKeys",
        file: "a.js",
        source: "a.c[`d`]\n",
    },
    {
        rule: "complexity/useLiteralKeys",
        file: "a.js",
        source: 'a.c[`d`] = "something"\n',
    },
    {
        rule: "complexity/useLiteralKeys",
        file: "a.js",
        source: "a = {\n\t['b']: d\n}\n",
    },
    {
        rule: "complexity/useLiteralKeys",
        file: "a.js",
        source: 'a["c" + "d"];\na[d.c];\n',
    },
    {
        rule: "complexity/useMathMinMax",
        file: "a.ts",
        source: 'const s = "x";\nconst r1 = s > b ? s : b;\nconst r2 = `a` > b ? `a` : b;\nconst r3 = ["foo", "bar"].reduce((a, b) => a > b ? a : b);\nconst r4 = [1, 2].reduce((a, b) => a > b ? a : b);\nconst words = ["x", "y"];\nconst r5 = words.reduce((a, b) => a > b ? a : b);\nconst r6 = [1, 2].reduce((a, b) => a > b ? a : b, "");\nconst r7 = [new Date(), new Date()].reduce((a, b) => a < b ? a : b);\nconst r8 = [s, 2].reduce((a, b) => a < b ? a : b);\nconst r9 = tag`a` > b ? tag`a` : b;\nconst nums = ["x"];\nnums.push("y");\nconst r10 = nums.reduce((a, b) => a > b ? a : b);\nconst r11 = ["a"].reduce((a, b, c) => c > b ? c : b);\nconst r12 = ["a"].reduce(function (a, b) { return a > b ? a : b; }, 0);\nfunction f(x: string, y: number, z = "a") { return [x > y ? x : y, z > y ? z : y, y > 1 ? y : 1]; }\nconst r13 = (q as string) > 1 ? (q as string) : 1;\nconst r14 = q! > 1 ? q! : 1;\nconst r15 = BigInt(1) > b ? BigInt(1) : b;\nlet t: string;\nconst r16 = t > 1 ? t : 1;\n',
    },
    {
        rule: "complexity/useMathMinMax",
        file: "a.js",
        source: "height > 50 ? 50 : height;\n",
    },
    {
        rule: "complexity/useMathMinMax",
        file: "a.js",
        source: "height < 50 ? 50 : height;\n",
    },
    {
        rule: "complexity/useMathMinMax",
        file: "a.js",
        source: "Math.min(height, 50);\n",
    },
    {
        rule: "complexity/useMathMinMax",
        file: "a.js",
        source: "Math.max(height, 50);\n",
    },
    {
        rule: "complexity/useMathMinMax",
        file: "a.js",
        source: "foo ? foo : bar;\n",
    },
    {
        rule: "complexity/useMathMinMax",
        file: "a.js",
        source: 'a > b ? b : a;\na > b ? a : b;\na < b ? a : b;\na < b ? b : a;\na >= b ? b : a;\na <= b ? a : b;\na > 50 ? a : 50;\n50 > a ? a : 50;\na > b ? c : a;\na == b ? a : b;\na.x > b ? b : a.x;\nf() > b ? b : f();\na > 1n ? 1n : a;\na > new Date() ? a : new Date();\na > "x" ? a : "x";\n(a > b) ? b : a;\na > b ? (b) : a;\n-a > b ? b : -a;\na + 1 > b ? b : a + 1;\na > b ? b : a ? 1 : 2;\nx = a > b ? b : a;\na > b ? b : a, 1;\na !== b ? a : b;\n`a` > b ? b : `a`;\nnull > b ? b : null;\n',
    },
    {
        rule: "complexity/useNumericLiterals",
        file: "a.js",
        source: 'parseInt("111110111", 2);\n',
    },
    {
        rule: "complexity/useNumericLiterals",
        file: "a.js",
        source: 'Number.parseInt("767", 8);\n',
    },
    {
        rule: "complexity/useNumericLiterals",
        file: "a.js",
        source: 'Number.parseInt("-1f7", 16);\n',
    },
    {
        rule: "complexity/useNumericLiterals",
        file: "a.js",
        source: "parseInt(1);\nparseInt(1, 3);\nNumber.parseInt(1);\nNumber.parseInt(1, 3);\n\n0b111110111 === 503;\n0o767 === 503;\n0x1F7 === 503;\n\na[parseInt](1,2);\n\nparseInt(foo);\nparseInt(foo, 2);\nNumber.parseInt(foo);\nNumber.parseInt(foo, 2);\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "foo && foo.bar && foo.bar.baz && foo.bar.baz.buzz\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "foo.bar && foo.bar.baz.buzz\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "foo !== undefined && foo.bar != undefined && foo.bar.baz !== null && foo.bar.baz.buzz\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "((foo || {}).bar || {}).baz;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "(await (foo1 || {}).foo2 || {}).foo3;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.ts",
        source: "(((typeof x) as string) || {}).bar;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "!foo || !foo.bar\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "foo && bar;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "foo || {};\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "(foo = 2 || {}).bar;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "foo || foo.bar;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: 'foo["some long"] && foo["some long string"].baz\n',
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: 'foo && foo.bar;\nfoo && foo.bar && x;\nx && foo && foo.bar;\nfoo && foo();\nfoo && foo.bar();\nfoo.bar && foo.bar();\nfoo && foo[0];\nfoo && foo[a];\nfoo && foo["a"];\nfoo["a"] && foo["a"].b;\nfoo && foo.bar.baz;\nfoo && foo?.bar;\nfoo?.bar && foo.bar.baz;\nfoo && bar.baz;\nfoo.bar && foo.baz;\nfoo && foo.bar === 1;\nfoo != null && foo.bar;\nfoo !== null && foo.bar;\nfoo != undefined && foo.bar;\nnull != foo && foo.bar;\nfoo !== undefined && foo !== null && foo.bar;\ntypeof foo !== "undefined" && foo.bar;\nfoo && foo.bar && foo.bar.baz;\nfoo && foo.bar && foo.baz;\n(foo && foo.bar) && foo.bar.baz;\nfoo && (foo.bar && foo.bar.baz);\nthis.foo && this.foo.bar;\nfoo.bar && foo.bar.baz && foo.bar.baz.qux();\n!foo || !foo.bar;\n!foo || foo.bar;\nfoo || foo.bar;\n!foo || !foo.bar || !foo.bar.baz;\nfoo == null || foo.bar;\n(foo || {}).bar;\n(foo || {})[0];\n(foo || {})();\n(foo ?? {}).bar;\n(foo || []).bar;\n(foo || {}).bar.baz;\n((foo || {}).bar || {}).baz;\n(foo.a || {}).bar;\n(foo() || {}).bar;\n(foo || { a: 1 }).bar;\nif (foo && foo.bar) {}\nconst x = foo && foo.bar;\nfoo && foo.bar && foo.bar.baz || x;\nfoo && foo.bar.baz && foo.bar.baz.qux;\nfoo && foo.bar !== undefined && foo.bar.baz;\nfoo.bar && foo.bar.baz.buzz && foo.bar.baz.buzz.x;\na.b && a.b.c && a.b.c.d && e;\nfoo && foo.bar(a) && foo.bar(a).baz;\nfoo && foo.#bar;\nfoo && foo.bar++;\n',
    },
    {
        rule: "complexity/useRegexLiterals",
        file: "a.js",
        source: 'new RegExp("abc", "u");\n',
    },
    {
        rule: "complexity/useRegexLiterals",
        file: "a.js",
        source: '/abc/u;\n\nnew RegExp("abc", flags);\n',
    },
    {
        rule: "complexity/useSimpleNumberKeys",
        file: "a.js",
        source: "({ 0x1: 1 });\n",
    },
    {
        rule: "complexity/useSimpleNumberKeys",
        file: "a.js",
        source: '({ 11_1.11: "ee" });\n',
    },
    {
        rule: "complexity/useSimpleNumberKeys",
        file: "a.js",
        source: "({ 0o1: 1 });\n",
    },
    {
        rule: "complexity/useSimpleNumberKeys",
        file: "a.js",
        source: "({ 1n: 1 });\n",
    },
    {
        rule: "complexity/useSimpleNumberKeys",
        file: "a.js",
        source: '({ 11_1.11: "ee" });\n',
    },
    {
        rule: "complexity/useSimpleNumberKeys",
        file: "a.js",
        source: '({ 0: "zero" });\n({ 122: "integer" });\n({ 1.22: "floating point" });\n({ 3.1e12: "floating point with e" });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: "<FirstComponent children={'foo'} />\n",
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.js",
        source: "React.createElement('div', { children: 'foo' });\n",
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: '<div children="x" />;\n<div children />;\n<div {...{children: 1}} />;\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'React.createElement("div", { children: "foo" });\ncreateElement("div", { children: "foo" });\nReact.createElement("div", { "children": "foo" });\nReact.createElement("div", { ["children"]: "foo" });\nReact.createElement("div", { children });\nReact.createElement(Foo, { children: 1 });\nReact.createElement(x, { children: 1 });\nReact.createElement("div", { a: { children: 1 } });\nfoo.createElement("div", { children: 1 });\nReact.createElement("div", props, { children: 1 });\nReact["createElement"]("div", { children: 1 });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'import { createElement } from "react";\ncreateElement("div", { children: "foo" });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'import { createElement as h } from "react";\nh("div", { children: "foo" });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'import { createElement } from "preact";\ncreateElement("div", { children: "foo" });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'import React from "react";\nReact.createElement("div", { children: "foo" });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'import * as R from "react";\nR.createElement("div", { children: "foo" });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'import R from "react";\nR.createElement("div", { children: "foo" });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'const React = foo;\nReact.createElement("div", { children: "foo" });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'import React from "preact";\nReact.createElement("div", { children: "foo" });\n',
    },
    {
        rule: "correctness/noChildrenProp",
        file: "a.jsx",
        source: 'React.createElement("div", { children: "foo", children: 2 });\nReact.createElement("div", { children() {} });\nReact.createElement("div", { ...x, children: 1 });\nReact.createElement("div", { children: 1 }, "x");\nReact.createElement();\nReact.createElement("div", { children: 1 }).x;\nReact?.createElement("div", { children: 1 });\n(React.createElement)("div", { children: 1 });\n<Foo.Bar children={1} />;\n<div children={1}>x</div>;\n',
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function makeComponent(label) {\n  function MyComponent() {\n    return <div>{label}</div>;\n  }\n  return MyComponent;\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function makeHook(key) {\n  function useMyHook() {\n    return useState(key);\n  }\n  return useMyHook;\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function MyComponent() {\n  return <div>Hello</div>;\n}\n\nfunction useMyHook() {\n  return useState(0);\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function withAuth(WrappedComponent) {\n  function AuthenticatedComponent(props) {\n    return <WrappedComponent {...props} />;\n  }\n  return AuthenticatedComponent;\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function a() { function B() { return <div />; } }\nfunction a() { function useB() {} }\nfunction a() { const B = () => <div />; }\nfunction a() { const useB = () => {}; }\nfunction a() { const B = function () {}; }\nfunction a() { function B() {} }\nfunction a() { function B() { return null; } }\nfunction a() { function Bx() { return 1; } }\nconst a = () => { function B() { return <div />; } };\nclass X { m() { function B() { return <div />; } } }\nfunction a() { if (x) { function B() { return <div />; } } }\nfunction A() { function B() { return <div />; } }\nfunction useA() { function useB() {} }\nfunction a() { return function B() { return <div />; }; }\nfunction a() { return () => <div />; }\nfunction a() { const B = memo(() => <div />); }\nfunction a() { const B = forwardRef(() => <div />); }\nfunction a() { const B = React.memo(function () { return <div />; }); }\nfunction a() { const obj = { B() { return <div />; } }; }\nfunction a() { const { B } = x; }\nfunction a() { let B; B = () => <div />; }\nfunction a() { function use() {} function useb() {} function use_b() {} function _B() { return <div />; } }\nfunction a() { const [B] = [() => <div />]; }\nfunction a(Wrapped) { function B() { return <Wrapped />; } }\nfunction a(Wrapped) { const B = (props) => <Wrapped {...props} />; }\nfunction a(x) { function B() { return <div>{x}</div>; } }\nfunction a() { const C = 1; function B() { return <C />; } }\nfunction a(p) { function B() { return p; } }\nfunction a(p) { function useB() { return p; } }\nfunction a(Wrapped) { function useB() { return useState(Wrapped); } }\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function a(Wrapped) { function B() { return 1; } }\nfunction a({ Wrapped }) { function B() { return 1; } }\nconst a = (Wrapped) => { function B() { return 1; } };\nfunction a(Wrapped) { function c() { function B() { return 1; } } }\nfunction a(x, Y) { function B() {} }\nfunction a(_Y) { function B() {} }\nfunction a(...Y) { function B() {} }\nfunction a(Y = 1) { function B() {} }\nfunction a() { const B = 1; }\nfunction a() { const B = x; }\nfunction a() { const B = foo(() => <div />); }\nfunction a() { const B = class {}; }\nfunction a() { class B {} }\nfunction a() { const B = React.forwardRef(() => <div />); }\nfunction a() { const B = memo(x); }\nfunction a() { const B = async () => {}; }\nfunction a() { const useB = function* () {}; }\nfunction a() { var B = () => 1, C = () => 2; }\nfunction a() { B.c = () => 1; }\nfunction a() { this.B = () => 1; }\nfunction a() { exports.B = () => 1; }\nclass X { m() { const B = () => 1; } static s() { function useC() {} } constructor() { function D() {} } get g() { function E() {} } }\nclass X { f = () => { function B() {} }; }\nconst o = { m() { function B() {} }, n: function () { function C() {} }, p: () => { function D() {} } };\nfunction a() { function UPPER() {} function B_C() {} function B1() {} function \u00c4() {} }\nexport default function () { function B() {} }\n(function () { function B() {} })();\n(() => { function B() {} })();\nfunction a() { function useB_c() {} function use1() {} function use\u00c4() {} }\n",
    },
    {
        rule: "correctness/noConstantCondition",
        file: "a.js",
        source: "if (false) {\n    doSomethingUnfinished();\n}\n",
    },
    {
        rule: "correctness/noConstantCondition",
        file: "a.js",
        source: "if (Boolean(1)) {\n    doSomethingAlways();\n}\n",
    },
    {
        rule: "correctness/noConstantCondition",
        file: "a.js",
        source: "if (undefined) {\n    doSomethingUnfinished();\n}\n",
    },
    {
        rule: "correctness/noConstantCondition",
        file: "a.js",
        source: "for (;-2;) {\n    doSomethingForever();\n}\n",
    },
    {
        rule: "correctness/noConstantCondition",
        file: "a.js",
        source: "while (typeof x) {\n    doSomethingForever();\n}\n",
    },
    {
        rule: "correctness/noConstantCondition",
        file: "a.js",
        source: "var result = 0 ? a : b;\n",
    },
    {
        rule: "correctness/noConstantCondition",
        file: "a.js",
        source: 'if (x === 0) {\n    doSomething();\n}\n\nfor (;;) {\n    doSomethingForever();\n}\n\nwhile (typeof x === "undefined") {\n    doSomething();\n}\n\ndo {\n    doSomething();\n} while (x);\n\nvar result = x !== 0 ? a : b;\n\n// Exception\nwhile (true) {\n    if (x) { break; }\n    x = f();\n}\n',
    },
    {
        rule: "correctness/noConstantMathMinMaxClamp",
        file: "a.js",
        source: "Math.min(0, Math.max(100, x));\n",
    },
    {
        rule: "correctness/noConstantMathMinMaxClamp",
        file: "a.js",
        source: "Math.max(100, Math.min(0, x));\n",
    },
    {
        rule: "correctness/noConstantMathMinMaxClamp",
        file: "a.js",
        source: "Math.min(100, Math.max(0, x));\n",
    },
    {
        rule: "correctness/noConstantMathMinMaxClamp",
        file: "a.js",
        source: "Math.min(Math.max(x, 100), 0);\nMath.min(-5, Math.max(5, x));\n",
    },
    {
        rule: "correctness/noConstAssign",
        file: "a.js",
        source: "const a = 1;\na = 4;\n",
    },
    {
        rule: "correctness/noConstAssign",
        file: "a.js",
        source: "const a = 2;\na += 1;\n",
    },
    {
        rule: "correctness/noConstAssign",
        file: "a.js",
        source: "const a = 1;\n++a;\n",
    },
    {
        rule: "correctness/noConstAssign",
        file: "a.js",
        source: "const a = 1, b = 2;\n\na = 2;\n",
    },
    {
        rule: "correctness/noConstAssign",
        file: "a.js",
        source: "const a = 10;\nlet b = 10;\nb = 20;\n",
    },
    {
        rule: "correctness/noConstructorReturn",
        file: "a.js",
        source: "class A {\n    constructor() {\n        return 0;\n    }\n}\n",
    },
    {
        rule: "correctness/noConstructorReturn",
        file: "a.js",
        source: "class A {\n    constructor() {}\n}\n",
    },
    {
        rule: "correctness/noConstructorReturn",
        file: "a.js",
        source: "class B {\n    constructor(x) {\n        return;\n    }\n}\n",
    },
    {
        rule: "correctness/noEmptyCharacterClassInRegex",
        file: "a.js",
        source: '/^a[]/.test("a"); // false\n',
    },
    {
        rule: "correctness/noEmptyCharacterClassInRegex",
        file: "a.js",
        source: '/^a[^]/.test("ax"); // true\n',
    },
    {
        rule: "correctness/noEmptyCharacterClassInRegex",
        file: "a.js",
        source: '/^a[xy]/.test("ay"); // true\n',
    },
    {
        rule: "correctness/noEmptyCharacterClassInRegex",
        file: "a.js",
        source: '/^a[^xy]/.test("ab"); // true\n',
    },
    {
        rule: "correctness/noEmptyCharacterClassInRegex",
        file: "a.js",
        source: '/^a\\[]/.test("a[]"); // true\n',
    },
    {
        rule: "correctness/noEmptyPattern",
        file: "a.js",
        source: "var {} = foo;\n",
    },
    {
        rule: "correctness/noEmptyPattern",
        file: "a.js",
        source: "var {a: {}} = foo;\n",
    },
    {
        rule: "correctness/noEmptyPattern",
        file: "a.js",
        source: "function foo({}) {}\n",
    },
    {
        rule: "correctness/noEmptyPattern",
        file: "a.js",
        source: "var {a = {}} = foo;\nvar {a, b = {}} = foo;\nvar {a = []} = foo;\nfunction foo({a = {}}) {}\nfunction foo({a = []}) {}\nvar [a] = foo;\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var math = Math();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var newMath = new Math();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var json = JSON();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var newJSON = new JSON();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var reflect = Reflect();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var newReflect = new Reflect();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var atomics = Atomics();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var newAtomics = new Atomics();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var intl = Intl();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: "var newIntl = new Intl();\n",
    },
    {
        rule: "correctness/noGlobalObjectCalls",
        file: "a.js",
        source: 'function area(r) {\n    return Math.PI * r * r;\n}\n\nvar object = JSON.parse("{}");\n\nvar value = Reflect.get({ x: 1, y: 2 }, "x");\n\nvar first = Atomics.load(foo, 0);\n\nvar segmenterFr = new Intl.Segmenter("fr", { granularity: "word" });\n',
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.cjs",
        source: "if (test) {\n    function f() {}\n}\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.js",
        source: "if (test) {\n    var x = 1;\n}\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.cjs",
        source: "function f() {\n    if (test) {\n        function g() {}\n    }\n}\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.js",
        source: "function f() {\n    if (test) {\n        var x = 1;\n    }\n}\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.js",
        source: "// inside a module, function declarations are block-scoped and thus allowed.\nif (test) {\n    function f() {}\n}\nexport {}\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.js",
        source: "function f() { }\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.js",
        source: "function f() {\n    function g() {}\n}\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.js",
        source: "function f() {\n    var x = 1;\n}\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.js",
        source: "function f() {\n    if (test) {\n        const g = function() {};\n    }\n}\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.js",
        source: "class S { static { if (a) { var x = 1; } } }\nfor (var i = 0; i < 1; i++) {}\nif (a) for (var j of b) {}\nfunction f() { for (var k = 0; ; ) {} }\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.cjs",
        source: "if (a) { function f() {} }\nclass S2 { static { if (a) { function g() {} } } }\n",
    },
    {
        rule: "correctness/noInnerDeclarations",
        file: "a.ts",
        source: 'namespace N { if (a) { var x = 1; } var y = 2; }\ndeclare module "m" { var z: number; }\nexport var q = 1;\nswitch (a) { case 1: var s = 1; }\n',
    },
    {
        rule: "correctness/noInvalidBuiltinInstantiation",
        file: "a.js",
        source: "const text = new BigInt(1);\n",
    },
    {
        rule: "correctness/noInvalidBuiltinInstantiation",
        file: "a.js",
        source: "const map = Map([\n  ['foo', 'bar']\n]);\n",
    },
    {
        rule: "correctness/noInvalidBuiltinInstantiation",
        file: "a.js",
        source: "const text = BigInt(1);\n",
    },
    {
        rule: "correctness/noInvalidBuiltinInstantiation",
        file: "a.js",
        source: "const map = new Map([\n ['foo', 'bar']\n]);\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A {\n    constructor() {\n        super();\n    }\n}\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends undefined {\n    constructor() {\n        super();\n    }\n}\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "export default class A extends B {\n    constructor() {\n        super();\n    }\n}\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "export class A {\n    constructor() {}\n}\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { constructor() { foo(); } }\nclass A3 extends null { constructor() { super(); } }\nclass A4 extends 5 { constructor() { super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { m() { super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { const f = () => super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { super.x(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { constructor() { class C { constructor() { super(); } } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "const o = { m() { super(); } };\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "super();\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { function f() { super(); } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends null { constructor() { super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A {\n  constructor() {\n    super(1);\n    super(2);\n  }\n}\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { m() { super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "const A = class { constructor() { super(); } };\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { static { super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { x = super(); }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { m() { super.x(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { const f = () => super.x; } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { function f() { super.x; } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { ({ m() { super.x; } }); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "debugger;\nclass A { m() { super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "debugger;\nclass A { constructor() { super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "super.x;\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "function f() { super.x; }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "const o = { m() { super.x; } };\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { m() { class C { n() { super.x; } } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { x = super.y; }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { static m() { super.x; } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { m() { const f = () => super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { super(); } }\ndebugger;\nsuper();\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "const o = { m() { () => super.x; } };\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { constructor() { super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { constructor() { const o = { m() { super(); } }; } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "function f() { class C { constructor() { super(); } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { m() { class C { constructor() { super(); } } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { class C { constructor() { super(); } } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { constructor() { class C { constructor() { super(); } } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { super(); super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { if (x) super(); super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { () => super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { () => super(); super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { super(); () => super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends 1 { constructor() { super(); super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends 1 { constructor() { () => super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { f(super()); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { if (a) { super(); } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { x = super(); y = super(); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { super(super()); } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A extends B { constructor() { super(); class C extends 1 { constructor() { super(); } } } }\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "const A = class extends B { constructor() { const C = class { constructor() { super(); } }; } };\n",
    },
    {
        rule: "correctness/noInvalidConstructorSuper",
        file: "a.js",
        source: "class A { constructor() { new (class extends B { constructor() { super(); } })(); super(); } }\n",
    },
    {
        rule: "correctness/noInvalidUseBeforeDeclaration",
        file: "a.js",
        source: "function f() {\n    console.log(x);\n    let x;\n}\n",
    },
    {
        rule: "correctness/noInvalidUseBeforeDeclaration",
        file: "a.js",
        source: "function f() {\n    console.log(x);\n    var x = 0;\n}\n",
    },
    {
        rule: "correctness/noInvalidUseBeforeDeclaration",
        file: "a.js",
        source: "function f(a = b, b = 0) {}\n",
    },
    {
        rule: "correctness/noInvalidUseBeforeDeclaration",
        file: "a.js",
        source: "new C();\nclass C {}\n",
    },
    {
        rule: "correctness/noInvalidUseBeforeDeclaration",
        file: "a.js",
        source: "f();\nfunction f() {}\n",
    },
    {
        rule: "correctness/noInvalidUseBeforeDeclaration",
        file: "a.js",
        source: "// An export can reference a variable before its declaration.\nexport { CONSTANT };\nconst CONSTANT = 0;\n",
    },
    {
        rule: "correctness/noInvalidUseBeforeDeclaration",
        file: "a.js",
        source: "function f() { return CONSTANT; }\nconst CONSTANT = 0;\n",
    },
    {
        rule: "correctness/noInvalidUseBeforeDeclaration",
        file: "a.ts",
        source: "function f() {\n    new C();\n}\nlet c: C;\nclass C {}\n",
    },
    {
        rule: "correctness/noInvalidUseBeforeDeclaration",
        file: "a.ts",
        source: "const e = E.A;\nenum E { A }\nfunction h() { return z; }\nlet z = 1;\nfoo(y);\nusing y = a;\ntype T = typeof w;\nconst w = 1;\n",
    },
    {
        rule: "correctness/noJsxNamespace",
        file: "a.jsx",
        source: "<ns:testcomponent />\n",
    },
    {
        rule: "correctness/noJsxNamespace",
        file: "a.jsx",
        source: '<svg:circle cx="50" cy="50" r="40" />\n',
    },
    {
        rule: "correctness/noJsxNamespace",
        file: "a.jsx",
        source: "<testcomponent />\n",
    },
    {
        rule: "correctness/noJsxNamespace",
        file: "a.jsx",
        source: "<object.TestComponent />\n",
    },
    {
        rule: "correctness/noNonoctalDecimalEscape",
        file: "a.js",
        source: 'const x = "\\8";\n',
    },
    {
        rule: "correctness/noNonoctalDecimalEscape",
        file: "a.js",
        source: 'const x = "Don\'t use \\8 escape.";\n',
    },
    {
        rule: "correctness/noNonoctalDecimalEscape",
        file: "a.js",
        source: 'const x = "Don\'t use \\9 escape.";\n',
    },
    {
        rule: "correctness/noNonoctalDecimalEscape",
        file: "a.js",
        source: 'const x = "8";\n',
    },
    {
        rule: "correctness/noNonoctalDecimalEscape",
        file: "a.js",
        source: 'const x = "Don\'t use \\\\8 and \\\\9 escapes.";\n',
    },
    {
        rule: "correctness/noPlaywrightMissingAwait",
        file: "a.js",
        source: "test('example', async ({ page }) => {\n    expect(page.getByRole('button')).toBeVisible();\n});\n",
    },
    {
        rule: "correctness/noPlaywrightMissingAwait",
        file: "a.js",
        source: "test('example', async ({ page }) => {\n    test.step('step', async () => {});\n});\n",
    },
    {
        rule: "correctness/noPlaywrightMissingAwait",
        file: "a.js",
        source: "test('example', async ({ page }) => {\n    await expect(page.getByRole('button')).toBeVisible();\n});\n",
    },
    {
        rule: "correctness/noPlaywrightMissingAwait",
        file: "a.js",
        source: "test('example', async ({ page }) => {\n    await test.step('step', async () => {});\n});\n",
    },
    {
        rule: "correctness/noPlaywrightMissingAwait",
        file: "a.js",
        source: "test('example', async ({ page }) => {\n    return expect(page.getByRole('button')).toBeVisible();\n});\n",
    },
    {
        rule: "correctness/noPlaywrightMissingAwait",
        file: "a.js",
        source: 'test("a", async ({ page }) => {\n  expect(page).toHaveURL("x");\n  expect(page).not.toBeVisible();\n  expect.soft(page).toBeVisible();\n  expect.poll(() => 1).toBe(1);\n  expect(1).toBe(1);\n  expect(page).toBeVisible().then(f);\n  const p = expect(page).toBeVisible();\n  void expect(page).toBeVisible();\n  page.click("x");\n  test.step("s", async () => {});\n  await Promise.all([expect(page).toBeVisible()]);\n  expect(page).resolves.toBe(1);\n  expect(locator).toHaveText("a");\n  expect(locator).toHaveCount(1);\n  expect(page).toBeOK;\n  f(expect(page).toBeVisible());\n  return expect(page).toBeVisible();\n});\nconst g = () => expect(page).toBeVisible();\nasync function h() { expect(page).toBeVisible(); }\nexpect(page).toBeVisible();\n',
    },
    {
        rule: "correctness/noPlaywrightMissingAwait",
        file: "a.js",
        source: "expect(x).toBeAttached();\nexpect(x).toBeChecked();\nexpect(x).toBeDisabled();\nexpect(x).toBeEditable();\nexpect(x).toBeEmpty();\nexpect(x).toBeEnabled();\nexpect(x).toBeFocused();\nexpect(x).toBeHidden();\nexpect(x).toBeInViewport();\nexpect(x).toBeOK();\nexpect(x).toBeVisible();\nexpect(x).toContainText();\nexpect(x).toContainClass();\nexpect(x).toHaveAccessibleDescription();\nexpect(x).toHaveAccessibleErrorMessage();\nexpect(x).toHaveAccessibleName();\nexpect(x).toHaveAttribute();\nexpect(x).toHaveClass();\nexpect(x).toHaveCount();\nexpect(x).toHaveCSS();\nexpect(x).toHaveId();\nexpect(x).toHaveJSProperty();\nexpect(x).toHaveRole();\nexpect(x).toHaveScreenshot();\nexpect(x).toHaveText();\nexpect(x).toHaveTitle();\nexpect(x).toHaveURL();\nexpect(x).toHaveValue();\nexpect(x).toHaveValues();\nexpect(x).toMatchAriaSnapshot();\nexpect(x).toPass();\nexpect(x).toBe();\nexpect(x).toEqual();\nexpect(x).toMatchSnapshot();\nexpect(x).toHaveLength();\nexpect(x).toBeTruthy();\n",
    },
    {
        rule: "correctness/noPlaywrightMissingAwait",
        file: "a.js",
        source: 'expect(page).toBeVisible();\nexpect(locator).toBeVisible();\nexpect(page.locator("x")).toBeVisible();\nexpect(myLocator).toBeVisible();\nexpect(el).toBeVisible();\nexpect(getByRole("x")).toBeVisible();\nexpect(screen.getByRole("x")).toBeVisible();\nexpect(this.page).toBeVisible();\nexpect(page.getByText("x").first()).toBeVisible();\nexpect(pageX).toBeVisible();\nexpect(frame.locator("a")).toBeVisible();\nexpect(x.page).toBeVisible();\nexpect(button).toBeVisible();\nexpect(p.getByTestId("a")).toBeVisible();\nexpect(loc).toBeVisible();\nexpect(item.locator).toBeVisible();\nexpect(Locator).toBeVisible();\nexpect(page.foo).toBeVisible();\nexpect(page).toBeChecked();\nexpect(page).toHaveAttribute("a");\nexpect(page).toHaveValue("a");\nexpect(page).toHaveRole("a");\nexpect(page).toHaveClass("a");\nexpect(page).toBeEmpty();\nexpect(page).toBeDisabled();\nexpect(page).toBeEnabled();\nexpect(page).toHaveAccessibleName("a");\nexpect(page).toBe(1);\nexpect(response).toBeOK();\nexpect(page.getByRole("a")).toHaveValue("x");\nexpect(page).not.not.toBeVisible();\nexpect(userLocator).toBeVisible();\nexpect(locators.a).toBeVisible();\nexpect(page.locator).toBeVisible();\nexpect(page.getByRole).toBeVisible();\nexpect(await page.locator("a")).toBeVisible();\nexpect(getByLabel("a")).toBeVisible();\nexpect(page.frameLocator("a").locator("b")).toBeVisible();\nexpect(row.getByRole("cell")).toBeVisible();\nexpect(page["locator"]("a")).toBeVisible();\n',
    },
    {
        rule: "correctness/noPrecisionLoss",
        file: "a.js",
        source: "const x = 9007199254740993\n",
    },
    {
        rule: "correctness/noPrecisionLoss",
        file: "a.js",
        source: "const x = 5.123000000000000000000000000001\n",
    },
    {
        rule: "correctness/noPrecisionLoss",
        file: "a.js",
        source: "const x = 0x20000000000001\n",
    },
    {
        rule: "correctness/noPrecisionLoss",
        file: "a.js",
        source: "const x = 0x2_000000000_0001;\n",
    },
    {
        rule: "correctness/noPrecisionLoss",
        file: "a.js",
        source: "const x = 12345\nconst x = 123.456\nconst x = 123e34\nconst x = 12300000000000000000000000\nconst x = 0x1FFFFFFFFFFFFF\nconst x = 9007199254740991\nconst x = 9007_1992547409_91\n",
    },
    {
        rule: "correctness/noPrivateImports",
        file: "sub/foo.js",
        source: "/**\n * @package\n */\nexport const fooPackageVariable = 1;\n",
    },
    {
        rule: "correctness/noPrivateImports",
        file: "bar.js",
        source: '// Attempt to import package private variable from `sub/foo.js` from\n// outside its `sub` module:\nimport { fooPackageVariable } from "./sub/foo.js";\n\n/**\n * @private For test purposes only!\n */\nexport function getTestStuff() {}\n',
    },
    {
        rule: "correctness/noPrivateImports",
        file: "bar.test.js",
        source: '// Attempt to import a private export. To allow this, you probably want\n// to configure an `override` to disable this rule in test files.\n// See: https://biomejs.dev/reference/configuration/#overrides\nimport { getTestStuff } from "./bar.js";\n',
    },
    {
        rule: "correctness/noPrivateImports",
        file: "sub/index.js",
        source: '// Package-private exports can be imported from inside the same module.\nimport { fooPackageVariable } from "./foo.js";\n\n// Resources (anything other than JS/TS files) are always exempt.\nimport { barResource } from "../resources/bar.png";\n\n/** @private */\nexport const subPrivateVariable = 2;\n',
    },
    {
        rule: "correctness/noPrivateImports",
        file: "sub/deep/index.js",
        source: '// Private exports are accessible within the same module only, but\n// modules can be nested. So the following works because you can always\n// import from the index file of a parent module:\nimport { subPrivateVariable } from "../index.js";\n',
    },
    {
        rule: "correctness/noPrivateImports",
        file: "bar.js",
        files: {
            "sub/foo.js":
                "/**\n * @package\n */\nexport const pkg = 1;\n/** @private */\nexport const priv = 2;\n/** @public */\nexport const pub = 3;\nexport const plain = 4;\n/** @access package */\nexport function accessPkg() {}\n/** @access private */\nexport class AccessPriv {}\n/**\n * Docs.\n * @private\n */\nexport default function () {}\nexport { inner as renamed };\n/** @private */\nconst inner = 1;\n/** @package */\nexport type T = 1;\n",
            "sub/index.js":
                "/** @private */\nexport const idxPriv = 1;\n/** @package */\nexport const idxPkg = 1;\n",
            "sub/mod.ts": "/** @private */\nexport const modPriv = 1;\n",
            "sub/deep/x.js":
                "/** @private */\nexport const deepPriv = 1;\n/** @package */\nexport const deepPkg = 1;\n",
            "other.ts": "/** @private */\nexport const otherPriv = 1;\n",
        },
        source: 'import { pkg, priv, pub, plain, accessPkg, AccessPriv, renamed } from "./sub/foo.js";\nimport def from "./sub/foo.js";\nimport * as all from "./sub/foo.js";\nimport { pkg as p2 } from "./sub/foo";\nimport { idxPriv, idxPkg } from "./sub/index.js";\nimport { idxPriv as i2 } from "./sub";\nimport { modPriv } from "./sub/mod.ts";\nimport { deepPriv, deepPkg } from "./sub/deep/x.js";\nimport { otherPriv } from "./other.ts";\nimport { otherPriv as o2 } from "./other";\nexport { pkg as re } from "./sub/foo.js";\nconst d = await import("./sub/foo.js");\nimport { missing } from "./nope.js";\n',
    },
    {
        rule: "correctness/noPrivateImports",
        file: "sub/bar.js",
        files: {
            "sub/foo.js":
                "/**\n * @package\n */\nexport const pkg = 1;\n/** @private */\nexport const priv = 2;\n/** @public */\nexport const pub = 3;\nexport const plain = 4;\n/** @access package */\nexport function accessPkg() {}\n/** @access private */\nexport class AccessPriv {}\n/**\n * Docs.\n * @private\n */\nexport default function () {}\nexport { inner as renamed };\n/** @private */\nconst inner = 1;\n/** @package */\nexport type T = 1;\n",
            "sub/index.js":
                "/** @private */\nexport const idxPriv = 1;\n/** @package */\nexport const idxPkg = 1;\n",
            "sub/mod.ts": "/** @private */\nexport const modPriv = 1;\n",
            "sub/deep/x.js":
                "/** @private */\nexport const deepPriv = 1;\n/** @package */\nexport const deepPkg = 1;\n",
            "other.ts": "/** @private */\nexport const otherPriv = 1;\n",
        },
        source: 'import { pkg, priv, idxPriv, idxPkg } from "./foo.js";\nimport { idxPriv as a, idxPkg as b } from "./index.js";\nimport { deepPriv, deepPkg } from "./deep/x.js";\n',
    },
    {
        rule: "correctness/noPrivateImports",
        file: "sub/deep/y.js",
        files: {
            "sub/foo.js":
                "/**\n * @package\n */\nexport const pkg = 1;\n/** @private */\nexport const priv = 2;\n/** @public */\nexport const pub = 3;\nexport const plain = 4;\n/** @access package */\nexport function accessPkg() {}\n/** @access private */\nexport class AccessPriv {}\n/**\n * Docs.\n * @private\n */\nexport default function () {}\nexport { inner as renamed };\n/** @private */\nconst inner = 1;\n/** @package */\nexport type T = 1;\n",
            "sub/index.js":
                "/** @private */\nexport const idxPriv = 1;\n/** @package */\nexport const idxPkg = 1;\n",
            "sub/mod.ts": "/** @private */\nexport const modPriv = 1;\n",
            "sub/deep/x.js":
                "/** @private */\nexport const deepPriv = 1;\n/** @package */\nexport const deepPkg = 1;\n",
            "other.ts": "/** @private */\nexport const otherPriv = 1;\n",
        },
        source: 'import { pkg, priv } from "../foo.js";\nimport { idxPriv, idxPkg } from "../index.js";\nimport { deepPriv, deepPkg } from "./x.js";\n',
    },
    {
        rule: "correctness/noPrivateImports",
        file: "bar.js",
        options: { defaultVisibility: "package" },
        files: {
            "sub/foo.js":
                "/**\n * @package\n */\nexport const pkg = 1;\n/** @private */\nexport const priv = 2;\n/** @public */\nexport const pub = 3;\nexport const plain = 4;\n/** @access package */\nexport function accessPkg() {}\n/** @access private */\nexport class AccessPriv {}\n/**\n * Docs.\n * @private\n */\nexport default function () {}\nexport { inner as renamed };\n/** @private */\nconst inner = 1;\n/** @package */\nexport type T = 1;\n",
            "sub/index.js":
                "/** @private */\nexport const idxPriv = 1;\n/** @package */\nexport const idxPkg = 1;\n",
            "sub/mod.ts": "/** @private */\nexport const modPriv = 1;\n",
            "sub/deep/x.js":
                "/** @private */\nexport const deepPriv = 1;\n/** @package */\nexport const deepPkg = 1;\n",
            "other.ts": "/** @private */\nexport const otherPriv = 1;\n",
        },
        source: 'import { plain, pub } from "./sub/foo.js";\n',
    },
    {
        rule: "correctness/noQwikUseVisibleTask",
        file: "a.js",
        source: "useVisibleTask$(() => {\n  console.log('Component is visible');\n});\n",
    },
    {
        rule: "correctness/noQwikUseVisibleTask",
        file: "a.js",
        source: "useTask$(() => {\n  console.log('Task executed');\n});\n",
    },
    {
        rule: "correctness/noQwikUseVisibleTask",
        file: "a.js",
        source: 'useVisibleTask$();\nfoo.useVisibleTask$(() => {});\nconst x = useVisibleTask$;\nfunction C() { useVisibleTask$(() => {}, { strategy: "x" }); }\nuseVisibleTask(() => {});\n',
    },
    {
        rule: "correctness/noQwikUseVisibleTask",
        file: "a.js",
        source: 'import { useVisibleTask$ } from "@builder.io/qwik";\nuseVisibleTask$(() => {});\n',
    },
    {
        rule: "correctness/noQwikUseVisibleTask",
        file: "a.js",
        source: 'import { useVisibleTask$ as u } from "@builder.io/qwik";\nu(() => {});\n',
    },
    {
        rule: "correctness/noReactNativeRawText",
        file: "a.jsx",
        source: "<View>some text</View>\n",
    },
    {
        rule: "correctness/noReactNativeRawText",
        file: "a.jsx",
        source: "<View>{'some text'}</View>\n",
    },
    {
        rule: "correctness/noReactNativeRawText",
        file: "a.jsx",
        source: "const text = 'some text';\n<View>{`${text}`}</View>\n",
    },
    {
        rule: "correctness/noReactNativeRawText",
        file: "a.jsx",
        source: "<View><Text>some text</Text></View>\n",
    },
    {
        rule: "correctness/noReactNativeRawText",
        file: "a.jsx",
        source: "<View><Text>{'some text'}</Text></View>\n",
    },
    {
        rule: "correctness/noReactNativeRawText",
        file: "a.jsx",
        options: { skip: ["Title"] },
        source: "const Title = ({ children }) => <Text>{children}</Text>;\n<Title>This is the title</Title>;\n",
    },
    {
        rule: "correctness/noReactNativeRawText",
        file: "a.jsx",
        source: '<View>text</View>;\n<View> </View>;\n<View>\n</View>;\n<View>{"a"}{1}{`b`}{x}{true}{null}</View>;\n<View>{`a${b}c${d}`}</View>;\n<View>{`${a.b}`}</View>;\n<Text>a<View>b</View></Text>;\n<Animated.Text>a</Animated.Text>;\n<TSpan>a</TSpan>;\n<StyledText>a</StyledText>;\n<Foo.Text>a</Foo.Text>;\n<text>a</text>;\n<div>a</div>;\n<>a</>;\n<View>{cond && "a"}</View>;\n<View>{cond ? "a" : "b"}</View>;\n<View>  a  b  </View>;\n<View>&nbsp;</View>;\n<View>{\'\'}</View>;\n<View>{"a" + "b"}</View>;\n',
    },
    {
        rule: "correctness/noRenderReturnValue",
        file: "a.jsx",
        source: "const foo = ReactDOM.render(<div />, document.body);\n",
    },
    {
        rule: "correctness/noRenderReturnValue",
        file: "a.jsx",
        source: "ReactDOM.render(<div />, document.body);\n",
    },
    {
        rule: "correctness/noRenderReturnValue",
        file: "a.jsx",
        source: "const a = ReactDOM.render(<div />, b);\nlet c; c = ReactDOM.render(<div />, b);\nfoo(ReactDOM.render(<div />, b));\nconst d = { x: ReactDOM.render(<div />, b) };\nconst e = () => ReactDOM.render(<div />, b);\nfunction f() { return ReactDOM.render(<div />, b); }\nconst g = React.render(<div />, b);\nconst h = render(<div />, b);\nconst i = ReactDOM?.render(<div />, b);\nx = y ? ReactDOM.render(<div />, b) : 1;\nconst j = ReactDOM.render;\nvoid ReactDOM.render(<div />, b);\n",
    },
    {
        rule: "correctness/noRenderReturnValue",
        file: "a.jsx",
        source: 'import { render } from "react-dom";\nconst a = render(<div />, b);\n',
    },
    {
        rule: "correctness/noRenderReturnValue",
        file: "a.jsx",
        source: 'import ReactDOM from "react-dom";\nconst a = ReactDOM.render(<div />, b);\n',
    },
    {
        rule: "correctness/noRenderReturnValue",
        file: "a.jsx",
        source: 'import ReactDOM from "react-dom/client";\nconst a = ReactDOM.render(<div />, b);\n',
    },
    {
        rule: "correctness/noRenderReturnValue",
        file: "a.jsx",
        source: 'import { render } from "react";\nconst a = render(<div />, b);\n',
    },
    {
        rule: "correctness/noSelfAssign",
        file: "a.js",
        source: "a = a;\n",
    },
    {
        rule: "correctness/noSelfAssign",
        file: "a.js",
        source: "[a] = [a];\n",
    },
    {
        rule: "correctness/noSelfAssign",
        file: "a.js",
        source: "({a: b} = {a: b});\n",
    },
    {
        rule: "correctness/noSelfAssign",
        file: "a.js",
        source: "a.b = a.b;\n",
    },
    {
        rule: "correctness/noSelfAssign",
        file: "a.js",
        source: "a[b] = a[b];\n",
    },
    {
        rule: "correctness/noSelfAssign",
        file: "a.js",
        source: "a[b].foo = a[b].foo;\n",
    },
    {
        rule: "correctness/noSelfAssign",
        file: "a.js",
        source: "a['b'].foo = a['b'].foo;\n",
    },
    {
        rule: "correctness/noSelfAssign",
        file: "a.js",
        source: "a &= a;\nvar a = a;\nlet a = a;\nconst a = a;\n[a, b] = [b, a];\n",
    },
    {
        rule: "correctness/noSetterReturn",
        file: "a.js",
        source: "class A {\n    set foo(x) {\n        return x;\n    }\n}\n",
    },
    {
        rule: "correctness/noSetterReturn",
        file: "a.js",
        source: "const b = {\n    set foo(x) {\n        return x;\n    },\n};\n",
    },
    {
        rule: "correctness/noSetterReturn",
        file: "a.js",
        source: "const c = {\n    set foo(x) {\n        if (x) {\n            return x;\n        }\n    },\n};\n",
    },
    {
        rule: "correctness/noSetterReturn",
        file: "a.js",
        source: "// early-return\nclass A {\n    set foo(x) {\n        if (x) {\n            return;\n        }\n    }\n}\n",
    },
    {
        rule: "correctness/noSetterReturn",
        file: "a.js",
        source: "// not a setter\nclass B {\n  set(x) {\n    return x;\n  }\n}\n",
    },
    {
        rule: "correctness/noStringCaseMismatch",
        file: "a.js",
        source: 'if (s.toUpperCase() === "Abc") {}\n',
    },
    {
        rule: "correctness/noStringCaseMismatch",
        file: "a.js",
        source: 'while (s.toLowerCase() === "Abc") {}\n',
    },
    {
        rule: "correctness/noStringCaseMismatch",
        file: "a.js",
        source: 'if (s.toUpperCase() === "ABC") {}\nwhile (s.toLowerCase() === "abc") {}\nfor (;s.toLocaleLowerCase() === "ABC";) {}\nwhile (s.toLocaleUpperCase() === "abc") {}\nfor (let s = "abc"; s === "abc"; s = s.toUpperCase()) {}\n',
    },
    {
        rule: "correctness/noStringCaseMismatch",
        file: "a.js",
        source: 'if (s.toUpperCase() !== "Abc") {}\nif ("Abc" == s.toLowerCase()) {}\nswitch (s.toUpperCase()) { case "abc": break; }\nif (a.toString() === "Abc") {}\n',
    },
    {
        rule: "correctness/noSwitchDeclarations",
        file: "a.js",
        source: "switch (foo) {\n    case 0:\n        const x = 1;\n        break;\n    case 2:\n        x; // `x` can be used while it is not initialized\n        break;\n}\n",
    },
    {
        rule: "correctness/noSwitchDeclarations",
        file: "a.js",
        source: "switch (foo) {\n    case 0:\n        function f() {}\n        break;\n    case 2:\n        f(); // `f` can be called here\n        break;\n}\n",
    },
    {
        rule: "correctness/noSwitchDeclarations",
        file: "a.js",
        source: "switch (foo) {\n    case 0:\n        class A {}\n        break;\n    default:\n        new A(); // `A` can be instantiated here\n        break;\n}\n",
    },
    {
        rule: "correctness/noSwitchDeclarations",
        file: "a.js",
        source: "switch (foo) {\n    case 0: {\n        const x = 1;\n        break;\n    }\n    case 1:\n        // `x` is not visible here\n        break;\n}\n",
    },
    {
        rule: "correctness/noUnreachable",
        file: "a.js",
        source: "function example() {\n    return;\n    neverCalled();\n}\n",
    },
    {
        rule: "correctness/noUnreachable",
        file: "a.js",
        source: "function example() {\n    for(let i = 0; i < 10; ++i) {\n        break;\n    }\n}\n",
    },
    {
        rule: "correctness/noUnreachable",
        file: "a.js",
        source: "function example() {\n    for(const key in value) {\n        continue;\n        neverCalled();\n    }\n}\n",
    },
    {
        rule: "correctness/noUnreachableSuper",
        file: "a.js",
        source: "class A extends B {\n    constructor() {}\n}\n",
    },
    {
        rule: "correctness/noUnreachableSuper",
        file: "a.js",
        source: "class A extends B {\n    constructor(value) {\n        this.prop = value;\n        super();\n    }\n}\n",
    },
    {
        rule: "correctness/noUnreachableSuper",
        file: "a.js",
        source: "class A extends B {\n    constructor(cond) {\n        if(cond) {\n            super();\n        }\n    }\n}\n",
    },
    {
        rule: "correctness/noUnreachableSuper",
        file: "a.js",
        source: "export default class A extends B {\n    constructor() {\n        super();\n    }\n}\n",
    },
    {
        rule: "correctness/noUnreachableSuper",
        file: "a.js",
        source: "export class A {\n    constructor() {}\n}\n",
    },
    {
        rule: "correctness/noUnreachableSuper",
        file: "a.js",
        source: "class A extends B { constructor() { super(); super(); } }\nclass A2 extends B { constructor() { if (a) super(); else super(); } }\nclass A3 extends B { constructor() { if (a) super(); super(); } }\nclass A4 extends B { constructor() { if (a) return; super(); } }\nclass A5 extends B { constructor() { super(); this.x = 1; } }\nclass A6 extends B { constructor() { this.x; } }\nclass A7 extends B { constructor() { throw new Error(); } }\nclass A8 extends B { constructor() { a ? super() : super(); } }\nclass A9 extends B { constructor() { a && super(); } }\nclass A10 extends B { constructor() { for (;;) { super(); } } }\nclass A11 extends B { constructor() { try { super(); } catch { super(); } } }\nclass A12 extends B { constructor() { switch (a) { case 1: super(); break; default: super(); } } }\nclass A13 extends B { constructor() { const f = () => this; super(); } }\nclass A14 extends B { constructor() { super.x(); super(); } }\nclass A15 extends null { constructor() {} }\nclass A16 { constructor() { super(); } }\nclass A17 extends B { constructor() { return {}; } }\nclass A18 extends B { constructor() { super(this.x); } }\nclass A19 extends B { constructor() { while (a) { super(); } } }\nclass A20 extends B { constructor() { super(); return; } }\nclass A21 extends B { constructor() { f(super()); } }\nclass A22 extends B { constructor() { if (a) { super(); return; } super(); } }\nclass A23 extends B { constructor() { label: { super(); break label; } } }\nclass A24 extends B { constructor() { do { super(); } while (false); } }\n",
    },
    {
        rule: "correctness/noUnreachableSuper",
        file: "a.js",
        source: "class A1 extends B { constructor() { while (a) { super(); } super(); } }\nclass A2 extends B { constructor() { for (;a;) { super(); } } }\nclass A3 extends B { constructor() { for (const x of y) super(); } }\nclass A4 extends B { constructor() { while (true) { super(); } } }\nclass A5 extends B { constructor() { do { super(); break; } while (a); } }\nclass A6 extends B { constructor() { super(); while (a) { this.x; } } }\nclass A7 extends B { constructor() { while (a) { this.x; } super(); } }\nclass A8 extends B { constructor() { this.x; super(); super(); } }\nclass A9 extends B { constructor() { if (a) return; super(); super(); } }\nclass A10 extends B { constructor() { super(); if (a) super(); } }\nclass A11 extends B { constructor() { if (a) super(); this.x; } }\nclass A12 extends B { constructor() { for (;;) { if (a) { super(); break; } } } }\nclass A13 extends B { constructor() { for (;;) { super(); break; } } }\nclass A14 extends B { constructor() { while (true) { super(); return; } } }\nclass A15 extends B { constructor() { try { f(); } finally { super(); } } }\nclass A16 extends B { constructor() { try { super(); } finally { } } }\nclass A17 extends B { constructor() { switch (a) { case 1: super(); } } }\nclass A18 extends B { constructor() { switch (a) { case 1: super(); default: super(); } } }\nclass A19 extends B { constructor() { if (a) { throw x; } else { super(); } } }\nclass A20 extends B { constructor() { a ? super() : this.x; } }\nclass A21 extends B { constructor() { super(), super(); } }\nclass A22 extends B { constructor() { a || super(); super(); } }\nclass A23 extends B { constructor() { const x = super(); } }\nclass A24 extends B { constructor() { class C { m() { this.x; } } super(); } }\nclass A25 extends B { constructor() { function g() { this.x; } super(); } }\nclass A26 extends B { constructor() { super(); class C extends D { constructor() {} } } }\n",
    },
    {
        rule: "correctness/noUnsafeFinally",
        file: "a.js",
        source: "(() => {\n    try {\n        return 1; // 1 is returned but suspended until finally block ends\n    } catch(err) {\n        return 2;\n    } finally {\n        return 3; // 3 is returned before 1, which we did not expect\n    }\n})();\n",
    },
    {
        rule: "correctness/noUnsafeFinally",
        file: "a.js",
        source: '(() => {\n    try {\n        throw new Error("Try"); // error is thrown but suspended until finally block ends\n    } finally {\n        return 3; // 3 is returned before the error is thrown, which we did not expect\n    }\n})();\n',
    },
    {
        rule: "correctness/noUnsafeFinally",
        file: "a.js",
        source: '(() => {\n    try {\n        throw new Error("Try")\n    } catch(err) {\n        throw err; // The error thrown from try block is caught and re-thrown\n    } finally {\n        throw new Error("Finally"); // Finally(...) is thrown, which we did not expect\n    }\n})();\n',
    },
    {
        rule: "correctness/noUnsafeFinally",
        file: "a.js",
        source: "(() => {\n    label: try {\n      return 0; // 0 is returned but suspended until finally block ends\n    } finally {\n      break label; // It breaks out the try-finally block, before 0 is returned.\n    }\n    return 1;\n})();\n",
    },
    {
        rule: "correctness/noUnsafeFinally",
        file: "a.js",
        source: "function a() {\n  switch (condition) {\n    case 'a': {\n      try {\n        console.log('a');\n        return;\n      } finally {\n        break;\n      }\n    }\n    case 'b': {\n      console.log('b');\n    }\n  }\n}\n",
    },
    {
        rule: "correctness/noUnsafeFinally",
        file: "a.js",
        source: 'let foo = function() {\n    try {\n        return 1;\n    } catch(err) {\n        return 2;\n    } finally {\n        console.log("hola!");\n    }\n};\n',
    },
    {
        rule: "correctness/noUnsafeFinally",
        file: "a.js",
        source: 'let foo = function() {\n    try {\n        return 1;\n    } catch(err) {\n        return 2;\n    } finally {\n        let a = function() {\n            return "hola!";\n        }\n    }\n};\n',
    },
    {
        rule: "correctness/noUnsafeFinally",
        file: "a.js",
        source: 'let foo = function(a) {\n    try {\n        return 1;\n    } catch(err) {\n        return 2;\n    } finally {\n        switch(a) {\n            case 1: {\n                console.log("hola!")\n                break;\n            }\n        }\n    }\n};\n',
    },
    {
        rule: "correctness/noUnsafeOptionalChaining",
        file: "a.js",
        source: "1 in obj?.foo;\n",
    },
    {
        rule: "correctness/noUnsafeOptionalChaining",
        file: "a.cjs",
        source: "with (obj?.foo);\n",
    },
    {
        rule: "correctness/noUnsafeOptionalChaining",
        file: "a.js",
        source: "for (bar of obj?.foo);\n",
    },
    {
        rule: "correctness/noUnsafeOptionalChaining",
        file: "a.js",
        source: "bar instanceof obj?.foo;\n",
    },
    {
        rule: "correctness/noUnsafeOptionalChaining",
        file: "a.js",
        source: "const { bar } = obj?.foo;\n",
    },
    {
        rule: "correctness/noUnsafeOptionalChaining",
        file: "a.js",
        source: "(obj?.foo)();\n",
    },
    {
        rule: "correctness/noUnsafeOptionalChaining",
        file: "a.js",
        source: "(baz?.bar).foo;\n",
    },
    {
        rule: "correctness/noUnsafeOptionalChaining",
        file: "a.js",
        source: "(obj?.foo)?.();\nobj?.foo();\n(obj?.foo ?? bar)();\nobj?.foo.bar;\nobj.foo?.bar;\nfoo?.()?.bar;\n",
    },
    {
        rule: "correctness/noUnsafeOptionalChaining",
        file: "a.js",
        source: "[...obj?.foo];\nfoo(...obj?.foo);\nnew (obj?.foo)();\nclass Q extends obj?.foo {}\n(a?.b?.c).d;\n(a && b?.c).d;\n(a || b?.c).d;\n(a ? b?.c : d).e;\n[a] = obj?.foo;\n",
    },
    {
        rule: "correctness/noUnusedFunctionParameters",
        file: "a.js",
        source: "function foo(myVar) {\n    console.log('foo');\n}\n",
    },
    {
        rule: "correctness/noUnusedFunctionParameters",
        file: "a.js",
        source: "new Promise((accept, reject) => {\n    window.setTimeout(accept, 1000);\n});\n",
    },
    {
        rule: "correctness/noUnusedFunctionParameters",
        file: "a.js",
        source: "const squares = [[1, 1], [2, 4], [3, 9], [4, 16]];\nsquares.filter(([k, v]) => v > 5);\n",
    },
    {
        rule: "correctness/noUnusedFunctionParameters",
        file: "a.js",
        source: "function foo(myVar) {\n    console.log(myVar);\n}\n",
    },
    {
        rule: "correctness/noUnusedFunctionParameters",
        file: "a.js",
        source: "function withObjectSpread({ a, ...rest }) {\n\t    return rest;\n}\n",
    },
    {
        rule: "correctness/noUnusedFunctionParameters",
        file: "a.js",
        options: { ignoreRestSiblings: false },
        source: "function withObjectSpread({ b, ...rest }) {\n\t    return rest;\n}\n",
    },
    {
        rule: "correctness/noUnusedImports",
        file: "a.js",
        source: "import A from 'mod';\n",
    },
    {
        rule: "correctness/noUnusedImports",
        file: "a.js",
        source: "import * as A from 'mod';\n",
    },
    {
        rule: "correctness/noUnusedImports",
        file: "a.ts",
        source: "import { type A, B } from 'mod';\n\nexport { B }\n",
    },
    {
        rule: "correctness/noUnusedImports",
        file: "a.ts",
        source: "// Header comment\nimport /*inner comment */ A from 'mod'; // Associated comment\n",
    },
    {
        rule: "correctness/noUnusedImports",
        file: "a.ts",
        source: "// Another header comment\nimport {\n    // A's header comment\n    type A, // A's comment\n    // B's header comment\n    B,\n} from 'mod';\n\nexport { B }\n",
    },
    {
        rule: "correctness/noUnusedImports",
        file: "a.ts",
        source: "import { A, type B } from 'mod';\n\nfunction f(arg: B): A {\n    return new A(arg);\n}\n",
    },
    {
        rule: "correctness/noUnusedImports",
        file: "a.ts",
        source: "import type {} from '@mui/lab/themeAugmentation';\n",
    },
    {
        rule: "correctness/noUnusedLabels",
        file: "a.js",
        source: "LOOP: for (const x of xs) {\n    if (x > 0) {\n        break;\n    }\n    f(x);\n}\n",
    },
    {
        rule: "correctness/noUnusedLabels",
        file: "a.js",
        source: "LOOP: for (const x of xs) {\n    if (x > 0) {\n        break LOOP;\n    }\n    f(x);\n}\n",
    },
    {
        rule: "correctness/noUnusedLabels",
        file: "a.js",
        source: "function nonNegative(n) {\n    DEV: assert(n >= 0);\n    return n;\n}\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.js",
        source: "class OnlyWrite {\n  #usedOnlyInWrite = 5;\n\n  method() {\n\t    this.#usedOnlyInWrite = 212;\n  }\n}\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.ts",
        source: " class TsBioo {\n   private unusedProperty = 5;\n }\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.ts",
        source: " class TsBioo {\n   private unusedMethod() {}\n }\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.js",
        source: "class UsedMember {\n  #usedMember = 42;\n\n  method() {\n\t    return this.#usedMember;\n  }\n}\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.js",
        source: "class UsedMember {\n  #usedMember;\n\n  method() {\n    this.#usedMember ??= getValue();\n  }\n}\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.ts",
        source: " class TsBioo {\n   private member: number;\n\n   set_with_name(name: string, value: number) {\n     this[name] = value;\n   }\n }\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.ts",
        source: "declare class A {\n    private a: number;\n}\nclass B {\n    #used = 1;\n    m() {\n        return #used in this;\n    }\n}\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        source: "let a = 4;\na++;\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        source: "function foo() {}\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        source: "function foo() {\n    foo();\n}\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        source: "const foo = () => {\n    foo();\n};\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.ts",
        source: "export function f<T>() {}\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        source: "const { brand } = car;\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        source: "function foo(b) {\n    console.log(b)\n};\nfoo();\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        source: "export function foo(_unused) {}\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.ts",
        source: "function used_overloaded(): number;\nfunction used_overloaded(s: string): string;\nfunction used_overloaded(s?: string) {\n    return s;\n}\nused_overloaded();\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        source: 'const car = { brand: "Tesla", year: 2019, countryCode: "US" };\nconst { brand, ...rest } = car;\nconsole.log(rest);\n',
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.ts",
        source: "const MyComponent = () => {};\nnamespace MyComponent {\n    export type Props = { id: string };\n}\nexport default MyComponent;\n",
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        options: { ignoreRestSiblings: false },
        source: 'const car = { brand: "Tesla", year: 2019, countryCode: "US" };\nconst { brand, ...other } = car;\nconsole.log(other);\n',
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        options: { ignoreRestSiblings: false },
        source: 'const car = { brand: "Tesla", year: 2019, countryCode: "US" };\nconst { brand: _, ...other } = car;\nconsole.log(other);\n',
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.js",
        options: { ignoreUsingDeclarations: true },
        source: "async function main() {\n    using resource = createResource();\n    await using connection = await openConnection();\n}\nmain();\n",
    },
    {
        rule: "correctness/noVoidElementsWithChildren",
        file: "a.jsx",
        source: "<br>invalid child</br>\n",
    },
    {
        rule: "correctness/noVoidElementsWithChildren",
        file: "a.jsx",
        source: '<img alt="some text" children={"some child"} />\n',
    },
    {
        rule: "correctness/noVoidElementsWithChildren",
        file: "a.js",
        source: "React.createElement('img', {}, 'child')\n",
    },
    {
        rule: "correctness/noVoidElementsWithChildren",
        file: "a.jsx",
        source: '<br dangerouslySetInnerHTML={{__html: "a"}} />;\n<hr></hr>;\n<img children="a">b</img>;\n',
    },
    {
        rule: "correctness/noVoidTypeReturn",
        file: "a.ts",
        source: "class A {\n    f(): void {\n        return undefined;\n    }\n}\n",
    },
    {
        rule: "correctness/noVoidTypeReturn",
        file: "a.ts",
        source: "const a = {\n    f(): void {\n        return undefined;\n    }\n}\n",
    },
    {
        rule: "correctness/noVoidTypeReturn",
        file: "a.ts",
        source: "function f(): void {\n    return undefined;\n}\n",
    },
    {
        rule: "correctness/noVoidTypeReturn",
        file: "a.ts",
        source: "export default function(): void {\n    return undefined;\n}\n",
    },
    {
        rule: "correctness/noVoidTypeReturn",
        file: "a.ts",
        source: "const g = (): void => {\n    return undefined;\n};\n",
    },
    {
        rule: "correctness/noVoidTypeReturn",
        file: "a.ts",
        source: "const h = function(): void {\n    return undefined;\n};\n",
    },
    {
        rule: "correctness/noVoidTypeReturn",
        file: "a.js",
        source: "class A {\n    f() {\n        return undefined;\n    }\n}\n",
    },
    {
        rule: "correctness/noVoidTypeReturn",
        file: "a.ts",
        source: "class B {\n    f(): void {}\n}\n",
    },
    {
        rule: "correctness/noVoidTypeReturn",
        file: "a.ts",
        source: "function f(): void {\n    return;\n}\n",
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: "// component-local data via function\nexport default {\n  /* \u2717 BAD */\n  data: { foo: null },\n};\n",
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: "// Composition API helper also deprecated\ndefineComponent({\n  /* \u2717 BAD */\n  data: { message: 'hi' }\n});\n",
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: "// Vue 3 entrypoint via createApp\ncreateApp({\n  /* \u2717 BAD */\n  data: { active: true }\n}).mount('#app');\n",
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: "// component-local data via function\nexport default {\n  /* \u2713 GOOD */\n  data() {\n    return { foo: null };\n  }\n};\n",
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: "// global registration with function syntax\nVue.component('my-comp', {\n  /* \u2713 GOOD */\n  data: function () {\n    return { count: 0 };\n  }\n});\n",
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: "// Composition API and createApp entrypoints\ndefineComponent({\n  /* \u2713 GOOD */\n  data() {\n    return { message: 'hi' };\n  }\n});\n\ncreateApp({\n  /* \u2713 GOOD */\n  data: function() {\n    return { active: true };\n  }\n}).mount('#app');\n",
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: 'import { defineComponent, createApp } from "vue";\ndefineComponent({ data: { a: 1 } });\ncreateApp({ data: { a: 1 } });\nexport default { data: { a: 1 } };\nfoo({ data: { a: 1 } });\ndefineComponent({ data: () => ({}) });\ndefineComponent({ "data": { a: 1 } });\ndefineComponent({ data: x });\n',
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: 'import { defineComponent } from "vue";\nexport default defineComponent({ data: { a: 1 } });\n',
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: "export default { data: { a: 1 } };\n",
    },
    {
        rule: "correctness/noVueDataObjectDeclaration",
        file: "a.js",
        source: 'import Vue from "vue";\nVue.component("x", { data: { a: 1 } });\nVue.extend({ data: { a: 1 } });\nnew Vue({ data: { a: 1 } });\nVue.mixin({ data: {} });\ndefineNuxtComponent({ data: {} });\n',
    },
    {
        rule: "correctness/noVueRefAsOperand",
        file: "a.js",
        source: 'import { ref } from "vue"\n\nconst count = ref(0)\ncount++\n',
    },
    {
        rule: "correctness/noVueRefAsOperand",
        file: "a.js",
        source: 'import { ref } from "vue"\n\nconst ok = ref(false)\nconst msg = ok ? "yes" : "no"\n',
    },
    {
        rule: "correctness/noVueRefAsOperand",
        file: "a.js",
        source: 'import { ref } from "vue"\n\nconst ok = ref(false)\nif (ok) {\n  //\n}\n',
    },
    {
        rule: "correctness/noVueRefAsOperand",
        file: "a.js",
        source: "import { ref } from \"vue\"\n\nexport default {\n  setup(_props, { emit }) {\n    const count = ref(0)\n    emit('increment', count)\n  }\n}\n",
    },
    {
        rule: "correctness/noVueRefAsOperand",
        file: "a.js",
        source: 'import { ref } from "vue"\n\nconst count = ref(0)\ncount.value++\n',
    },
    {
        rule: "correctness/noVueRefAsOperand",
        file: "a.js",
        source: 'import { ref } from "vue"\n\nconst ok = ref(true)\nconst msg = ok.value ? "yes" : "no"\nif (ok.value) {\n  //\n}\n',
    },
    {
        rule: "correctness/noVueRefAsOperand",
        file: "a.js",
        source: "import { ref } from \"vue\"\n\nexport default {\n  setup(_props, { emit }) {\n    const count = ref(0)\n    emit('increment', count.value)\n  }\n}\n",
    },
    {
        rule: "correctness/noVueRefAsOperand",
        file: "a.js",
        source: 'import { ref, computed, toRef, shallowRef, customRef, toRefs } from "vue";\nconst a = ref(0), b = computed(() => 1), c = toRef(x), d = shallowRef(1), e = customRef(f);\na + 1; -a; !a; a === 1; a ? 1 : 2; a && b; a || 1; a ?? 1; `${a}`; a++; a += 1; a = 1;\nif (a) {} while (b) {} for (;c;) {} do {} while (d); switch (e) {}\nf(a); a.value; a(); [a]; ({ a }); x = { k: a }; typeof a; a instanceof X; a.foo; a[0];\nconst { g } = toRefs(y); g + 1;\nlet h = ref(0); h + 1;\nfunction k() { const i = ref(0); return i + 1; }\nconst j = foo(0); j + 1;\n',
    },
    {
        rule: "correctness/noVueRefAsOperand",
        file: "a.js",
        source: "const a = ref(0);\na + 1;\n",
    },
    {
        rule: "correctness/noVueReservedProps",
        file: "a.js",
        source: "import {defineComponent} from 'vue';\n\nexport default defineComponent({\n    props: [\n        'key',\n    ]\n});\n",
    },
    {
        rule: "correctness/noVueReservedProps",
        file: "a.js",
        source: "import {defineComponent} from 'vue';\n\nexport default defineComponent({\n    props: ['foo']\n});\n",
    },
    {
        rule: "correctness/noVueReservedProps",
        file: "a.js",
        source: 'import { defineComponent } from "vue";\ndefineComponent({ props: ["key", "ref", "foo", `key`] });\ndefineComponent({ props: { key: String, ref: {}, foo: 1, "key": 1 } });\ndefineComponent({ "props": ["ref"] });\ndefineProps(["key"]);\ndefineProps({ ref: String });\ndefineComponent({ props: ["is", "slot", "slot-scope", "class", "style"] });\nexport default { props: ["key"] };\nfoo({ props: ["key"] });\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect } from "react";\n\nfunction component() {\n  let a = 1;\n  useEffect(() => {\n    console.log(a);\n  }, []);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect } from "react";\n\nfunction badComponent() {\n  let a = 1;\n  useEffect(() => {\n    console.log(a);\n  }, "not an array");\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect } from "react";\n\nfunction component() {\n    let unused = 1;\n    useEffect(() => {}, [unused]);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect, useState } from "react";\n\nfunction component() {\n  const [name, setName] = useState();\n  useEffect(() => {\n    console.log(name);\n    setName("i never change and don\'t need to be here");\n  }, [name, setName]);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect, useState } from "react";\n\nfunction component() {\n  const name = "foo"\n  // name doesn\'t change, so specifying it is redundant\n  useEffect(() => {\n    console.log(name);\n  }, [name]);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect } from "react";\n\nfunction component() {\n  let a = 1;\n  const b = a + 1;\n  useEffect(() => {\n    console.log(b);\n  }, []);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useCallback } from "react";\n\nfunction component() {\n  const Component = () => null;\n  const render = useCallback(() => <Component />, []);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect } from "react";\n\nfunction component() {\n  let a = 1;\n  useEffect(() => {\n    console.log(a);\n  }, [a]);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect } from "react";\n\nfunction component() {\n  const SECONDS_PER_DAY = 60 * 60 * 24;\n  useEffect(() => {\n    console.log(SECONDS_PER_DAY);\n  });\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect, useState } from "react";\n\nfunction component() {\n  const [name, setName] = useState();\n  useEffect(() => {\n    console.log(name);\n    setName("");\n  }, [name]);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.ts",
        source: 'import type { EffectCallback, DependencyList } from "react";\n// custom useEffect function\ndeclare function useEffect(cb: EffectCallback, deps?: DependencyList): void;\n\nfunction component() {\n  let name = "John Doe";\n  useEffect(() => {\n    console.log(name);\n  }, []);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect } from "react";\n\nfunction component() {\n  let a = 1;\n  // biome-ignore lint/correctness/useExhaustiveDependencies(a): suppress dependency a\n  useEffect(() => {\n    console.log(a);\n  }, []);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        source: 'import { useEffect } from "react";\n\nfunction component() {\n  let a = 1;\n  let b = 1;\n  // biome-ignore lint/correctness/useExhaustiveDependencies(a): suppress dependency a\n  // biome-ignore lint/correctness/useExhaustiveDependencies(b): suppress dependency b\n  useEffect(() => {\n    console.log(a, b);\n  }, []);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        options: {
            hooks: [
                { name: "useLocation", closureIndex: 0, dependenciesIndex: 1 },
                { name: "useQuery", closureIndex: 2, dependenciesIndex: 0 },
            ],
        },
        source: "function Foo() {\n  let stateVar = 1;\n  useLocation(() => {console.log(stateVar)}, []);\n}\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        options: {
            hooks: [
                { name: "useLocation", closureIndex: 0, dependenciesIndex: 1 },
                { name: "useQuery", closureIndex: 2, dependenciesIndex: 0 },
            ],
        },
        source: 'function Foo() {\n  let stateVar = 1;\n  useQuery([stateVar], "smthng", () => {console.log(stateVar)});\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.js",
        options: { hooks: [{ name: "useDispatch", stableResult: true }] },
        source: "const dispatch = useDispatch();\n// No need to list `dispatch` as dependency since it doesn't change\nconst doAction = useCallback(() => dispatch(someAction()), []);\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        options: { reportUnnecessaryDependencies: false },
        source: 'import { useEffect } from "react";\n\nfunction Foo() {\n  let stateVar = 1;\n  // not used but still OK\n  useEffect(() => {}, [stateVar]);\n}\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        options: { reportMissingDependenciesArray: true },
        source: "function noArrayYesProblem() {\n  let stateVar = 1;\n  React.useEffect(() => {});\n}\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a, b; useEffect(() => { a; b; }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a; React.useEffect(() => { a; }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect } from "preact/hooks";\nfunction C() { let a; useEffect(() => { a; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect } from "other";\nfunction C() { let a; useEffect(() => { a; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C({ a }) { useEffect(() => { a; }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C(props) { useEffect(() => { props.a; props.b.c; }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C(props) { useEffect(() => { props.a; }, [props]); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C(props) { useEffect(() => { props.a.b; }, [props.a]); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C(props) { useEffect(() => { props.a; }, [props.a.b]); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C(props) { useEffect(() => { props; }, [props.a]); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C(props) { useEffect(() => { props.a(); }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C(props) { useEffect(() => { props?.a; }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'function C(props) { useEffect(() => { props["a"]; props[k]; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "let g; function C() { useEffect(() => { g; window; }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { const [s, setS] = useState(); const [r, dispatch] = useReducer(); const ref = useRef(); const [p, start] = useTransition(); useEffect(() => { setS(); dispatch(); ref.current; start(); s; r; p; }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { const [s, setS] = React.useState(); const st = useState(); useEffect(() => { setS(); st[1](); }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'function C() { const a = 1, b = "x", c = 1 + 2, d = [], e = {}, f = () => {}, g = x, h = a + 1, i = `t`, j = -1, k = null, l = undefined, m = true; useEffect(() => { a; b; c; d; e; f; g; h; i; j; k; l; m; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a; useEffect(() => { a; }, [a, a]); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'function C() { let a; useEffect(() => {}, [a, 1, "x", b, window]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a; useEffect(() => { a; }, [...x]); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a; useEffect(() => { a = 1; a++; }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a; useMemo(() => a, []); useCallback(() => a, []); useLayoutEffect(() => a, []); useInsertionEffect(() => a, []); useImperativeHandle(ref, () => a, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a; useEffect(function () { a; }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a; const f = () => { a; }; useEffect(f, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a; useEffect(() => { const b = a; function g() { a; } }, []); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { let a; useEffect(() => { a; }); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: "function C() { useEffect(() => {}, x); }\n",
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a, b; useEffect(() => { a; b; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C({ a }) { useEffect(() => { a; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C(props) { useEffect(() => { props.a; props.b.c; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C(props) { useEffect(() => { props.a; }, [props]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C(props) { useEffect(() => { props.a.b; }, [props.a]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C(props) { useEffect(() => { props.a; }, [props.a.b]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C(props) { useEffect(() => { props; }, [props.a]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C(props) { useEffect(() => { props.a(); }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C(props) { useEffect(() => { props?.a; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C(props) { useEffect(() => { props["a"]; props[k]; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nlet g; function C() { useEffect(() => { g; window; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { const [s, setS] = useState(); const [r, dispatch] = useReducer(); const ref = useRef(); const [p, start] = useTransition(); useEffect(() => { setS(); dispatch(); ref.current; start(); s; r; p; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { const st = useState(); useEffect(() => { st[1](); }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { const a = 1, b = "x", c = 1 + 2, d = [], e = {}, f = () => {}, g = x, h = a + 1, i = `t`, j = -1, k = null, l = undefined, m = true; useEffect(() => { a; b; c; d; e; f; g; h; i; j; k; l; m; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a; }, [a, a]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => {}, [a, 1, "x", b, window]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a; }, [...x]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a = 1; a++; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useMemo(() => a, []); useCallback(() => a, []); useLayoutEffect(() => a, []); useInsertionEffect(() => a, []); useImperativeHandle(ref, () => a, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(function () { a; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; const f = () => { a; }; useEffect(f, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { const b = a; function g() { a; } }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a; }); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { useEffect(() => {}, x); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { const ref = useRef(); useEffect(() => { ref.current; }, [ref]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { const [s, setS] = useState(); useEffect(() => { s; }, [s, setS]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { const fn = useEffectEvent(() => {}); useEffect(() => { fn(); }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { const ctx = useContext(X); const id = useId(); useEffect(() => { ctx; id; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a; }, [a.b]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a.b; a.c; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a.b; a.b.c; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a; a.b; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a, b; useEffect(() => {}, [a, b]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a; }, [b]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { typeof a; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { function f() {} useEffect(() => { f(); }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { class K {} useEffect(() => { new K(); }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { (() => a)(); }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; const b = useMemo(() => a, [a]); useEffect(() => { b; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a.b = 1; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a.b(); }, [a.b]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a?.b.c; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a?.b; }, [a?.b]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a.b; }, [a?.b]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useReducer, useRef, useTransition, useMemo, useCallback, useLayoutEffect, useInsertionEffect, useImperativeHandle, useEffectEvent, useContext, useId } from "react";\nfunction C() { let a; useEffect(() => { a; }, [a,]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { let a;\n// biome-ignore lint/correctness/useExhaustiveDependencies(a): x\nuseEffect(() => { a; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { let a, b;\n// biome-ignore lint/correctness/useExhaustiveDependencies(a): x\nuseEffect(() => { a; b; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { let a;\n// biome-ignore lint/correctness/useExhaustiveDependencies(b): x\nuseEffect(() => { a; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { let a;\n// biome-ignore lint/correctness/useExhaustiveDependencies: x\nuseEffect(() => { a; }, [b]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C(props) { const { a } = props; useEffect(() => { a; }, [props]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { let a; const cb = useCallback(() => a, [a]); useEffect(() => { cb(); }, [cb]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { let a; useEffect(() => { if (x) { a; } }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { let a; useEffect(() => { return () => a; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { let a = 1; useEffect(() => { console.log(a); }, [a + 1]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { const x = cond ? 1 : 2; useEffect(() => { x; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C({ cond }) { const x = cond ? 1 : 2; useEffect(() => { x; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { const fn = function () {}; useEffect(() => { fn(); }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { let a; useEffect(() => { a; }, [a?.b, a]); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C() { const x = -y; const z = !w; useEffect(() => { x; z; }, []); }\n',
    },
    {
        rule: "correctness/useExhaustiveDependencies",
        file: "a.jsx",
        source: 'import { useEffect, useState, useRef, useCallback, useMemo } from "react";\nfunction C({ y }) { const x = -y; useEffect(() => { x; }, []); }\n',
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        source: "function Component1({ a }) {\n    if (a == 1) {\n        useEffect();\n    }\n}\n",
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        source: "function Component1({ a }) {\n    if (a != 1) {\n        return;\n    }\n\n    useEffect();\n}\n",
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        source: "function notAHook() {\n    useEffect();\n}\n",
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        source: "function Component1() {\n    useEffect();\n}\n",
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        source: 'test("the hook", () => {\n    renderHook(() => useHook());\n});\n',
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        source: "useEffect();\nfunction f() { useEffect(); }\nconst f2 = () => useEffect();\nfunction Comp() { useEffect(); useState(); React.useState(); }\nfunction Comp() { a && useEffect(); }\nfunction Comp() { a ? useEffect() : 1; }\nfunction Comp() { a ?? useEffect(); }\nfunction Comp() { for (;;) { useEffect(); } }\nfunction Comp() { while (a) useEffect(); }\nfunction Comp() { try { useEffect(); } catch {} }\nfunction Comp() { try {} catch { useEffect(); } }\nfunction Comp() { try {} finally { useEffect(); } }\nfunction Comp() { switch (a) { case 1: useEffect(); } }\nfunction Comp() { { useEffect(); } }\nfunction Comp() { label: { useEffect(); } }\nfunction Comp() { const x = () => useEffect(); }\nfunction Comp() { function inner() { useEffect(); } }\nfunction Comp() { items.map(() => useEffect()); }\nfunction useHook() { if (a) { useEffect(); } }\nfunction useHook() { useEffect(); }\nfunction Comp() { if (a) throw x; useEffect(); }\nfunction Comp() { if (a) { return; } else { useEffect(); } }\nfunction Comp() { a?.b(useEffect()); }\nfunction Comp() { a?.useEffect(); }\nfunction Comp() { x.useEffect(); }\nfunction Comp() { use(ctx); }\nfunction Comp() { if (a) use(ctx); }\nfunction Comp() { useEffect?.(); }\nfunction Comp() { return useEffect(); }\nfunction Comp() { for (const x of useItems()) {} }\nfunction Comp() { if (useEffect()) {} }\nfunction Comp() { while (useEffect()) {} }\nfunction Comp() { a || useEffect(); }\nfunction Comp() { const { a = useEffect() } = props; }\nfunction Comp(a = useEffect()) {}\nclass C { m() { useEffect(); } }\nconst o = { m() { useEffect(); } };\nconst Comp2 = () => { if (a) useEffect(); };\nconst Comp3 = memo(() => { if (a) useEffect(); });\nconst Comp4 = forwardRef(function () { if (a) useEffect(); });\nexport default function () { useEffect(); }\nasync function Comp() { useEffect(); }\nfunction* Comp() { useEffect(); }\nfunction Comp() { useEffect(async () => { useState(); }); }\n",
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        source: "export default () => { useEffect(); };\n",
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        source: "const f = function () { useEffect(); };\nconst g = () => { if (a) useEffect(); };\nfunction h() { items.map(() => useX()); }\nfunction h2() { function inner() { useX(); } }\nfunction useHook() { return () => useX(); }\nReact.useState();\nif (a) { React.useEffect(); }\nfunction Comp() { if (a) React.useEffect(); if (a) foo.useEffect(); }\nfunction use_x() { useX(); }\nfunction useHook() { if (a) return; useX(); }\nfunction Comp() { if (a) return null; useX(); }\nfunction Comp() { if (a) { b(); } useX(); }\nfunction Comp() { if (a) { if (b) return; } useX(); }\nfunction Comp() { for (;;) { break; } useX(); }\nfunction Comp() { switch (a) { case 1: return; } useX(); }\nfunction Comp() { try { return; } catch {} useX(); }\nfunction Comp() { a && b(); useX(); }\nfunction Comp() { const fn = () => { return; }; useX(); }\nfunction Comp() { while (a) { return; } useX(); }\nconst Comp5 = function () { if (a) useX(); };\nconst Comp6 = function named() { if (a) useX(); };\nlet Comp7; Comp7 = () => { if (a) useX(); };\nx.Comp8 = () => { if (a) useX(); };\nexport const Comp9 = () => { if (a) useX(); };\nconst v = { Comp10: () => { if (a) useX(); } };\n",
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        source: "function Comp() { do { useX(); } while (a); }\nfunction Comp() { do {} while (useX()); }\nfunction Comp() { for (let i = useX(); i < useY(); useZ()) {} }\nfunction Comp() { for (const k in useX()) {} }\nfunction Comp() { switch (useX()) { case useY(): break; } }\nfunction Comp() { useX() ? a : b; }\nfunction Comp() { useX() && a; }\nfunction Comp() { return; useX(); }\nconst Comp = () => { items.map(() => useX()); };\nconst lower = () => { items.map(() => useX()); };\nclass K { f = () => { if (a) useX(); }; }\nfunction Comp() { return <div onClick={() => useX()} />; }\nfunction Comp() { const [a = useX()] = b; }\nfunction Comp() { a = b || useX(); }\nfunction Comp() { if (a) { return; } useX(); useY(); }\nfunction Comp() { const x = a ? 1 : useX(); }\nfunction Comp() { a ||= useX(); }\nfunction Comp() { a ??= useX(); }\nconst Comp = memo(function () { items.map(() => useX()); });\nfunction Comp() { (() => { useX(); })(); }\nfunction useHook() { const cb = useCallback(() => { useX(); }); }\nx.y = function () { if (a) useX(); };\nexport default { setup() { useX(); } };\nfunction Comp() { try { a(); } catch { return; } useX(); }\nfunction Comp() { try { return; } finally { } useX(); }\n",
    },
    {
        rule: "correctness/useHookAtTopLevel",
        file: "a.js",
        options: { ignore: ["useFoo"] },
        source: "function Comp() { if (a) useFoo(); if (a) useBar(); if (a) React.useFoo(); }\nuseFoo();\n",
    },
    {
        rule: "correctness/useImageSize",
        file: "a.jsx",
        source: '<img src="/image.png"/>\n',
    },
    {
        rule: "correctness/useImageSize",
        file: "a.jsx",
        source: '<img src="/static/images/portrait-01.webp"/>\n',
    },
    {
        rule: "correctness/useImageSize",
        file: "a.jsx",
        source: '<img src="/image.png" width="200"/>\n',
    },
    {
        rule: "correctness/useImageSize",
        file: "a.jsx",
        source: '<img src="/image.png" height="200"/>\n',
    },
    {
        rule: "correctness/useImageSize",
        file: "a.jsx",
        source: '<img width="200" height="600" src="/static/images/portrait-01.webp" />\n',
    },
    {
        rule: "correctness/useImageSize",
        file: "a.jsx",
        source: '<img width="100" height="100" src="https://example.com/image.png" />\n',
    },
    {
        rule: "correctness/useImageSize",
        file: "a.jsx",
        source: '<img />;\n<img width={1} height={2} />;\n<img width height />;\n<img {...p} />;\n<img {...p} width="1" height="2" />;\n<Img />;\n<img width="" height="" />;\n<img width={undefined} height={null} />;\n<img src="x"></img>;\n',
    },
    {
        rule: "correctness/useInlineScriptId",
        file: "a.jsx",
        source: "import Script from 'next/script'\n\nexport default function Page() {\n  return (\n     <Script>{`console.log('Hello world!');`}</Script>\n  )\n}\n",
    },
    {
        rule: "correctness/useInlineScriptId",
        file: "a.jsx",
        source: "import Script from 'next/script'\n\nexport default function Page() {\n  return (\n     <Script dangerouslySetInnerHTML={{ __html: `console.log('Hello world!');` }} />\n  )\n}\n",
    },
    {
        rule: "correctness/useInlineScriptId",
        file: "a.jsx",
        source: "import Script from 'next/script'\n\nexport default function Page() {\n  return (\n     <Script id=\"my-script\">{`console.log('Hello world!');`}</Script>\n  )\n}\n",
    },
    {
        rule: "correctness/useInlineScriptId",
        file: "a.jsx",
        source: "import Script from 'next/script'\n\nexport default function Page() {\n  return (\n     <Script id=\"my-script\" dangerouslySetInnerHTML={{ __html: `console.log('Hello world!');` }} />\n  )\n}\n",
    },
    {
        rule: "correctness/useInlineScriptId",
        file: "a.jsx",
        source: 'import Script from "next/script";\n<Script>x</Script>;\n<Script> </Script>;\n<Script>{""}</Script>;\n<Script>{x}</Script>;\n<Script></Script>;\n<Script src="x" />;\n<Script id="a">x</Script>;\n<Script id>x</Script>;\n<Script {...p}>x</Script>;\n<Script {...{ id: "a" }}>x</Script>;\n<Script dangerouslySetInnerHTML={x} />;\n<Script id={x} dangerouslySetInnerHTML={x} />;\n<script>x</script>;\n<Script>\n</Script>;\n',
    },
    {
        rule: "correctness/useInlineScriptId",
        file: "a.jsx",
        source: 'import S from "next/script";\n<S>x</S>;\n<Script>x</Script>;\n',
    },
    {
        rule: "correctness/useInlineScriptId",
        file: "a.jsx",
        source: 'import { Script } from "next/script";\n<Script>x</Script>;\n',
    },
    {
        rule: "correctness/useInlineScriptId",
        file: "a.jsx",
        source: "<Script>x</Script>;\n",
    },
    {
        rule: "correctness/useIsNan",
        file: "a.js",
        source: "123 == NaN\n",
    },
    {
        rule: "correctness/useIsNan",
        file: "a.js",
        source: "123 != NaN\n",
    },
    {
        rule: "correctness/useIsNan",
        file: "a.js",
        source: "switch(foo) { case (NaN): break; }\n",
    },
    {
        rule: "correctness/useIsNan",
        file: "a.js",
        source: 'Number.NaN == "abc"\n',
    },
    {
        rule: "correctness/useIsNan",
        file: "a.js",
        source: "if (Number.isNaN(123) !== true) {}\n\nfoo(Number.NaN / 2)\n\nswitch(foo) {}\n",
    },
    {
        rule: "correctness/useJsxKeyInIterable",
        file: "a.jsx",
        source: "[<Hello />];\n",
    },
    {
        rule: "correctness/useJsxKeyInIterable",
        file: "a.jsx",
        source: "{items.map(item => <li>{item}</li>)}\n",
    },
    {
        rule: "correctness/useJsxKeyInIterable",
        file: "a.jsx",
        source: '[<Hello key="first" />, <Hello key="second" />, <Hello key="third" />];\n{items.map(item => <li key={item.id}>{item}</li>)}\n',
    },
    {
        rule: "correctness/useJsxKeyInIterable",
        file: "a.jsx",
        options: { checkShorthandFragments: true },
        source: "data.map((x) => <>{x}</>);\n",
    },
    {
        rule: "correctness/useJsxKeyInIterable",
        file: "a.jsx",
        source: '[<Hello />, <Hello key="a" />];\n[<Hello {...props} />];\n[<></>];\n[<React.Fragment />];\n[<Fragment />];\n[1, <div />];\n[[<div />]];\nconst x = [<div />];\nitems.map(item => <li />);\nitems.map(item => { return <li />; });\nitems.map(function (item) { return <li />; });\nitems.map(item => (<li />));\nitems.map(item => item ? <li /> : <span />);\nitems.map(item => item && <li />);\nitems.map(item => <><li /></>);\nitems.map(item => <li key={1}><span /></li>);\nitems.forEach(item => <li />);\nitems.filter(item => <li />);\nitems.flatMap(item => <li />);\nitems.foo(item => <li />);\nfoo(item => <li />);\nArray.from(items, item => <li />);\nitems.map(item => { const x = <li />; return x; });\nitems.map(item => { if (a) return <li />; return <span />; });\nitems.map(item => [<li />]);\nitems.map(item => <li key />);\nitems.map(item => <li {...{ key: 1 }} />);\nitems.map(item => React.createElement("li"));\nReact.Children.map(c, child => <li />);\nitems.map(async item => <li />);\nitems.map(item => () => <li />);\nitems.map(item => <li />, thisArg);\nitems.map(thisArg, item => <li />);\nitems?.map(item => <li />);\nitems["map"](item => <li />);\n',
    },
    {
        rule: "correctness/useJsxKeyInIterable",
        file: "a.jsx",
        source: 'items.map(item => { <li />; return null; });\nitems.map(item => { foo(<li />); });\nitems.map(item => { let x; x = <li />; return x; });\nitems.map(item => { { return <li />; } });\nitems.map(item => { const x = foo(<li />); });\nitems.map(item => { const x = [<li />]; });\nitems.map(item => { const x = cond ? <li /> : null; return x; });\nitems.map(item => { switch (a) { case 1: return <li />; } });\nitems.map(item => { return; });\nitems.map(item => { const x = <li />, y = <span />; });\nitems.map(item => { return <li key="a" />; });\nitems.map(item => { return <li>{[<span />]}</li>; });\nitems.map(item => item || <li />);\nitems.map(item => item ?? <li />);\nitems.map(item => (a, <li />));\nitems.map(item => <li></li>);\nitems.map(item => cond ? (a ? <li /> : <b />) : null);\nitems.map(item => { if (a) { return <li />; } else { return <b />; } });\nitems.map(item => { for (;;) return <li />; });\nitems.map(item => { try { return <li />; } catch {} });\n',
    },
    {
        rule: "correctness/useJsxKeyInIterable",
        file: "a.jsx",
        source: '[cond ? <a /> : <b />];\n[...x, <a />];\n[(<a />)];\n[a && <b />];\n[React.createElement("li")];\n[React.createElement("li", { key: 1 })];\nitems.map(item => React.createElement("li", { key: 1 }));\nitems.map(item => React.createElement("li", props));\nitems.map(item => React.createElement("li", { ...props }));\nitems.map(item => React.createElement("li", { id: 1 }));\nitems.map(item => createElement("li"));\nitems.map(item => { if (a) { return <a />; } else if (b) { return <b />; } else { return <c />; } });\nitems.map(item => { if (a) return <a />; else { return <b />; } });\nitems.map(item => { while (a) { return <a />; } });\nitems.map(item => { label: { return <a />; } });\nitems.map(item => { switch (a) { case 1: { return <a />; } default: return <b />; } });\nitems.map(item => { return <Foo.Bar />; });\nitems.map(item => { return <a key={undefined} />; });\n',
    },
    {
        rule: "correctness/useJsxKeyInIterable",
        file: "a.jsx",
        options: { checkShorthandFragments: true },
        source: "[<></>, <React.Fragment />];\nitems.map(item => <></>);\nitems.map(item => <><li /></>);\n",
    },
    {
        rule: "correctness/useJsxKeyInIterable",
        file: "a.jsx",
        source: "items.every(item => <li />);\nitems.find(item => <li />);\nitems.findIndex(item => <li />);\nitems.reduce(item => <li />);\nitems.reduceRight(item => <li />);\nitems.some(item => <li />);\nitems.findLast(item => <li />);\nitems.sort(item => <li />);\nitems.toSorted(item => <li />);\nitems.flat(item => <li />);\nitems.forEach(function (item) { return <li />; });\nitems.map(item => { if (a) { return <a />; } });\nitems.map(item => { if (a) { if (b) { return <a />; } } });\n",
    },
    {
        rule: "correctness/useParseIntRadix",
        file: "a.js",
        source: 'parseInt("071");\n',
    },
    {
        rule: "correctness/useParseIntRadix",
        file: "a.js",
        source: "parseInt(someValue);\n",
    },
    {
        rule: "correctness/useParseIntRadix",
        file: "a.js",
        source: 'parseInt("071", "abc");\n',
    },
    {
        rule: "correctness/useParseIntRadix",
        file: "a.js",
        source: 'parseInt("071", 37);\n',
    },
    {
        rule: "correctness/useParseIntRadix",
        file: "a.js",
        source: "parseInt();\n",
    },
    {
        rule: "correctness/useParseIntRadix",
        file: "a.js",
        source: 'parseInt("071", 10);\nparseInt("071", 8);\nparseFloat(someValue);\n',
    },
    {
        rule: "correctness/usePlaywrightValidDescribeCallback",
        file: "a.js",
        source: "test.describe('suite', async () => {\n    test('one', async ({ page }) => {});\n});\n",
    },
    {
        rule: "correctness/usePlaywrightValidDescribeCallback",
        file: "a.js",
        source: "test.describe('suite', (done) => {\n    test('one', async ({ page }) => {});\n});\n",
    },
    {
        rule: "correctness/usePlaywrightValidDescribeCallback",
        file: "a.js",
        source: "test.describe('suite', () => {\n    test('one', async ({ page }) => {});\n    test('two', async ({ page }) => {});\n});\n",
    },
    {
        rule: "correctness/usePlaywrightValidDescribeCallback",
        file: "a.js",
        source: "describe('suite', function() {\n    test('one', async ({ page }) => {});\n});\n",
    },
    {
        rule: "correctness/usePlaywrightValidDescribeCallback",
        file: "a.js",
        source: 'test.describe("a", async () => {});\ntest.describe("a", (x) => {});\ntest.describe("a", async (x) => {});\ntest.describe("a", async function () {});\ntest.describe.only("a", async () => {});\ntest.describe.serial("a", async () => {});\ntest.describe.parallel.only("a", async () => {});\ntest.describe("a", () => { return 1; });\ntest.describe("a", () => 1);\ntest.describe("a");\ntest.describe("a", f);\ndescribe("a", async () => {});\ntest.describe.skip("a", (x) => {});\ntest.describe(async () => {});\ntest.describe("a", { tag: "x" }, async () => {});\ntest.describe.configure({ mode: "serial" });\ntest.describe(() => {});\ntest.describe("a", { tag: "x" }, () => {});\ntest.describe();\ntest.describe(f);\ntest.describe("a", "b", f);\n',
    },
    {
        rule: "correctness/useQwikClasslist",
        file: "a.jsx",
        source: "<div class={classnames({ active: true, disabled: false })} />\n",
    },
    {
        rule: "correctness/useQwikClasslist",
        file: "a.jsx",
        source: "<div class={{ active: true, disabled: false }} />\n",
    },
    {
        rule: "correctness/useQwikClasslist",
        file: "a.jsx",
        source: '<div class={classnames("a")} />;\n<div className={classnames("a")} />;\n<div class={clsx("a")} />;\n<div class={cn("a")} />;\n<div class={classNames("a")} />;\n<div class={cx("a")} />;\n<div class={foo.classnames("a")} />;\n<Foo class={clsx("a")} />;\n<div class={twMerge("a")} />;\n<div class={classnames} />;\n',
    },
    {
        rule: "correctness/useQwikClasslist",
        file: "a.jsx",
        source: 'import cls from "classnames";\n<div class={cls("a")} />;\n',
    },
    {
        rule: "correctness/useQwikClasslist",
        file: "a.jsx",
        source: 'import clsx from "clsx";\n<div class={clsx("a")} />;\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/components/product.jsx",
        source: "// src/components/product.jsx\nimport { routeLoader$ } from '@builder.io/qwik-city';\nexport const useProducts = routeLoader$(async () => {});\n",
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/index.jsx",
        source: "// src/routes/index.jsx\nimport { routeLoader$ } from '@builder.io/qwik-city';\nexport const getProducts = routeLoader$(async () => {});\n",
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/index.jsx",
        source: "// src/routes/index.jsx\nimport { routeLoader$ } from '@builder.io/qwik-city';\nconst useProducts = routeLoader$(async () => {});\n",
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/index.jsx",
        source: "// src/routes/index.jsx\nimport { routeLoader$ } from '@builder.io/qwik-city';\nasync function fetcher() {}\nconst useProducts = routeLoader$(fetcher);\n",
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/index.jsx",
        source: "// src/routes/index.jsx\nimport { routeLoader$ } from '@builder.io/qwik-city';\nexport const useProducts = routeLoader$(async () => {});\n",
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/index.jsx",
        source: 'import { routeLoader$, routeAction$, globalAction$, server$, zod$, routeLoaderQrl } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\nexport const useB = routeAction$(async () => {});\nexport const useC = globalAction$(async () => {});\nexport const useD = server$(async () => {});\nexport const getE = routeAction$(async () => {});\nconst useF = routeAction$(async () => {});\nexport const useG = zod$({});\nexport let useH = routeLoader$(async () => {});\nexport const useI = routeLoaderQrl(x);\nrouteLoader$(async () => {});\nexport default routeLoader$(async () => {});\nexport const { useJ } = routeLoader$(async () => {});\nconst useK = routeLoader$(async () => {}); export { useK };\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/layout.jsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/plugin.jsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/plugin@auth.jsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/layout-x.jsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/a/index.tsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/a/b.jsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "routes/index.jsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/foo.jsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/index@x.jsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/layout!.jsx",
        source: 'import { routeLoader$ } from "@builder.io/qwik-city";\nexport const useA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/index.jsx",
        source: 'import { routeLoader$ } from "other";\nexport const getA = routeLoader$(async () => {});\n',
    },
    {
        rule: "correctness/useQwikLoaderLocation",
        file: "src/routes/index.jsx",
        source: "export const getA = routeLoader$(async () => {});\nconst useB = routeAction$(async () => {});\n",
    },
    {
        rule: "correctness/useQwikMethodUsage",
        file: "a.js",
        source: 'import { useSignal } from "@builder.io/qwik";\n\nexport const Counter = () => {\n  const count = useSignal(0);\n};\n',
    },
    {
        rule: "correctness/useQwikMethodUsage",
        file: "a.js",
        source: 'import { component$, useSignal } from "@builder.io/qwik";\n\nexport const Counter = component$(() => {\n  const count = useSignal(0);\n});\n\nexport const useCounter = () => {\n  const count = useSignal(0);\n  return count;\n};\n',
    },
    {
        rule: "correctness/useQwikMethodUsage",
        file: "a.js",
        source: "useSignal(0);\nfunction f() { useSignal(0); }\nconst Counter = component$(() => { useSignal(0); useStore({}); useTask$(() => {}); useFoo(); });\nconst useCounter = () => { useSignal(0); };\nfunction useCounter2() { useSignal(0); }\nconst Comp = component$(() => { const f = () => useSignal(0); });\nconst Comp2 = component$(function () { useSignal(0); });\nconst Comp3 = () => { useStore(); useTask$(); useComputed$(); useContext(); useId(); useFoo(); };\nconst Comp4 = foo$(() => { useSignal(); });\nconst X = component$(() => { if (a) { useSignal(); } });\nclass K { m() { useSignal(); } }\n",
    },
    {
        rule: "correctness/useQwikMethodUsage",
        file: "a.js",
        source: 'import { useSignal } from "@builder.io/qwik";\nuseSignal(0);\nconst Counter = () => { useSignal(0); };\n',
    },
    {
        rule: "correctness/useQwikMethodUsage",
        file: "a.js",
        source: 'import { useSignal } from "react";\nconst Counter = () => { useSignal(0); };\n',
    },
    {
        rule: "correctness/useQwikMethodUsage",
        file: "a.js",
        source: 'import { useSignal, component$ } from "@qwik.dev/core";\nconst Counter = () => { useSignal(0); };\nconst C = component$(() => { useSignal(0); });\n',
    },
    {
        rule: "correctness/useQwikMethodUsage",
        file: "a.js",
        source: 'import { useSignal as s } from "@builder.io/qwik";\nconst Counter = () => { s(0); };\n',
    },
    {
        rule: "correctness/useQwikMethodUsage",
        file: "a.js",
        source: 'import * as Q from "@builder.io/qwik";\nconst Counter = () => { Q.useSignal(0); };\n',
    },
    {
        rule: "correctness/useQwikMethodUsage",
        file: "a.js",
        source: 'import { useSignal, useStore, useTask$, component$, useFoo } from "@builder.io/qwik";\nfunction f() { useSignal(0); }\nconst Counter = component$(() => { useSignal(0); useStore({}); useTask$(() => {}); useFoo(); });\nconst useCounter = () => { useSignal(0); };\nfunction useCounter2() { useSignal(0); }\nconst Comp = component$(() => { const f = () => useSignal(0); });\nconst Comp2 = component$(function () { useSignal(0); });\nconst Comp4 = foo$(() => { useSignal(); });\nconst X = component$(() => { if (a) { useSignal(); } });\nclass K { m() { useSignal(); } }\nconst useX = function () { useSignal(); };\nconst Y = component$(() => { function inner() { useSignal(); } });\nconst useZ = () => { const g = () => useSignal(); };\nlet useW; useW = () => { useSignal(); };\nexport default component$(() => { useSignal(); });\nconst C2 = component(() => { useSignal(); });\nconst C3 = component$(() => { useFoo(); });\nconst C4 = () => { useFoo(); useStore(); useTask$(); };\n',
    },
    {
        rule: "correctness/useQwikValidLexicalScope",
        file: "a.js",
        source: '// Arrow function assigned without wrapping it in $(...)\nconst handleClick = () => {\n  console.log("clicked");\n};\n',
    },
    {
        rule: "correctness/useQwikValidLexicalScope",
        file: "a.js",
        source: 'const handleClick = $(() => {\n  // Valid: only using serializable variables or props\n  console.log("clicked");\n});\n',
    },
    {
        rule: "correctness/useQwikValidLexicalScope",
        file: "a.js",
        source: "const a = () => {};\nconst b = function () {};\nfunction c() {}\nlet d = () => {};\nconst e = $(() => {});\nconst f = component$(() => { const g = () => {}; });\nfoo(() => {});\nconst h = { i: () => {} };\nexport const j = () => {};\nconst k = async () => {};\nclass L { m = () => {}; }\nconst n = x ? () => {} : null;\n",
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.jsx",
        source: "<form\n  action={() => {\n    'use server';\n    // ...\n  }}\n>\n  // ...\n</form>\n",
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.js",
        source: "function serverFunction() {\n  'use server';\n  // ...\n}\n",
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.js",
        source: "'use server';\nexport function serverFunction() {\n  // ...\n}\n",
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.jsx",
        source: "<form\n  action={async () => {\n    'use server';\n    // ...\n  }}\n>\n  // ...\n</form>\n",
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.js",
        source: "async function serverFunction() {\n  'use server';\n  // ...\n}\n",
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.js",
        source: "'use server';\nexport async function serverFunction() {\n  // ...\n}\n",
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.jsx",
        source: 'function a() { "use server"; }\nconst b = () => { "use server"; };\nconst c = function () { "use server"; };\nconst o = { m() { "use server"; }, async n() { "use server"; } };\nclass K { m() { "use server"; } }\nfunction* g() { "use server"; }\nfunction d() { "use client"; }\nfunction e() { \'use server\'; }\nfunction f() { x(); "use server"; }\nexport default function () { "use server"; }\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.jsx",
        source: '"use server";\nexport default () => {};\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.jsx",
        source: '"use server";\nexport default function named() {}\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.jsx",
        source: '"use client";\nexport function a() {}\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.jsx",
        source: '"use strict";\n"use server";\nexport function a() {}\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.jsx",
        source: '// c\n"use server";\nexport function a() { function inner() {} }\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.js",
        source: '"use server";\nfunction d() {}\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.js",
        source: '"use server";\nconst e = () => {};\nexport { e };\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.js",
        source: '"use server";\nfunction d() {}\nexport default d;\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.js",
        source: '"use server";\nexport const f = async () => {}, g = () => {};\nexport let h = function* () {};\n',
    },
    {
        rule: "correctness/useReactAsyncServerFunction",
        file: "a.js",
        source: '"use server";\nexport function a() { "use server"; }\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "a.js",
        source: 'import { ProgressBarAndroid } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "a.js",
        source: 'import { ActivityIndicatorIOS } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "a.js",
        source: 'import { View } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "Button.droid.jsx",
        options: { androidPathPatterns: ["**/*.droid.jsx"] },
        source: 'import { ProgressBarAndroid } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "Button.android.jsx",
        options: { androidPathPatterns: ["**/*.droid.jsx"] },
        source: 'import { ProgressBarAndroid } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "Button.apple.jsx",
        options: { iosPathPatterns: ["**/*.apple.jsx"] },
        source: 'import { ActivityIndicatorIOS } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "Button.ios.jsx",
        options: { iosPathPatterns: ["**/*.apple.jsx"] },
        source: 'import { ActivityIndicatorIOS } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "a.js",
        source: 'import { ProgressBarAndroid, ActivityIndicatorIOS, View } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "Button.android.js",
        source: 'import { ProgressBarAndroid, ActivityIndicatorIOS, View } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "Button.ios.tsx",
        source: 'import { ProgressBarAndroid, ActivityIndicatorIOS, View } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "b.native.js",
        source: 'import { ProgressBarAndroid, ActivityIndicatorIOS, View } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "a.js",
        source: 'import { ToastAndroid, DatePickerIOS, ProgressViewIOS, SegmentedControlIOS, PermissionsAndroid, DrawerLayoutAndroid, TouchableNativeFeedback, ActionSheetIOS, BackHandler, InputAccessoryView, SafeAreaView, ToolbarAndroid, ViewPagerAndroid, AlertIOS, NavigatorIOS, StatusBarIOS, TabBarIOS, PushNotificationIOS, ImagePickerIOS, DynamicColorIOS, PlatformColor } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "a.js",
        source: 'import RN from "react-native";\nRN.ProgressBarAndroid;\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "a.js",
        source: 'import { ProgressBarAndroid as P } from "react-native";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "a.js",
        source: 'import { ProgressBarAndroid } from "react-native-web";\n',
    },
    {
        rule: "correctness/useReactNativePlatformComponents",
        file: "a.js",
        source: 'const { ProgressBarAndroid } = require("react-native");\n',
    },
    {
        rule: "correctness/useValidForDirection",
        file: "a.js",
        source: "for (var i = 0; i < 10; i--) {\n}\n",
    },
    {
        rule: "correctness/useValidForDirection",
        file: "a.js",
        source: "for (var i = 10; i >= 0; i++) {\n}\n",
    },
    {
        rule: "correctness/useValidForDirection",
        file: "a.js",
        source: "for (var i = 0; i > 10; i++) {\n}\n",
    },
    {
        rule: "correctness/useValidForDirection",
        file: "a.js",
        source: "for (var i = 0; i < 10; i++) {\n}\n",
    },
    {
        rule: "correctness/useValidTypeof",
        file: "a.js",
        source: 'typeof foo === "strnig";\n',
    },
    {
        rule: "correctness/useValidTypeof",
        file: "a.js",
        source: 'typeof foo == "undefimed";\n',
    },
    {
        rule: "correctness/useValidTypeof",
        file: "a.js",
        source: 'typeof bar != "nunber";\n',
    },
    {
        rule: "correctness/useValidTypeof",
        file: "a.js",
        source: "typeof foo === undefined;\n",
    },
    {
        rule: "correctness/useValidTypeof",
        file: "a.js",
        source: "typeof foo == 0;\n",
    },
    {
        rule: "correctness/useValidTypeof",
        file: "a.js",
        source: 'typeof foo === "string";\n',
    },
    {
        rule: "correctness/useValidTypeof",
        file: "a.js",
        source: 'typeof bar == "undefined";\n',
    },
    {
        rule: "correctness/useValidTypeof",
        file: "a.js",
        source: "typeof bar === typeof qux;\n",
    },
    {
        rule: "correctness/useValidTypeof",
        file: "a.js",
        source: "typeof foo === bar\n",
    },
    {
        rule: "correctness/useYield",
        file: "a.js",
        source: "function* foo() {\n  return 10;\n}\n",
    },
    {
        rule: "correctness/useYield",
        file: "a.js",
        source: "function* foo() {\n  yield 5;\n  return 10;\n}\n\nfunction foo() {\n  return 10;\n}\n\n// This rule does not warn on empty generator functions.\nfunction* foo() { }\n",
    },
    {
        rule: "nursery/useConsistentHeadingLevel",
        file: "a.md",
        source: "# Header 1\n### Header 3\n",
    },
    {
        rule: "nursery/useConsistentHeadingLevel",
        file: "a.md",
        source: "# Header 1\n## Header 2\n",
    },
    {
        rule: "nursery/useConsistentHeadingLevel",
        file: "a.md",
        source: "# A\n\ntext\n\n#### D\n## B\n#### C\nSetext\n======\n### E\n> # Q\n> ### R\n- # L\n\n  ### M\n",
    },
    {
        rule: "nursery/useConsistentHeadingLevel",
        file: "a.md",
        source: "# A\n\n<!-- biome-ignore lint/nursery/useConsistentHeadingLevel: skip -->\n### C\n\n#### D\n\n###### F\n",
    },
    {
        rule: "nursery/useConsistentUnicodeBom",
        file: "a.md",
        source: "\ufeff# Heading\n",
    },
    {
        rule: "nursery/useConsistentUnicodeBom",
        file: "a.md",
        source: "# Heading\n",
    },
    {
        rule: "nursery/useConsistentUnicodeBom",
        file: "a.md",
        options: { bom: "always" },
        source: "# Heading\n",
    },
    {
        rule: "nursery/useConsistentUnicodeBom",
        file: "a.md",
        options: { bom: "always" },
        source: "\ufeff# Heading\n",
    },
    {
        rule: "nursery/useConsistentUnicodeBom",
        file: "a.md",
        options: { bom: "always" },
        source: "",
    },
    {
        rule: "nursery/useFencedCodeLanguage",
        file: "a.md",
        source: "```\nconsole.log(1)\n```\n",
    },
    {
        rule: "nursery/useFencedCodeLanguage",
        file: "a.md",
        source: "```js\nconsole.log(1)\n```\n",
    },
    {
        rule: "nursery/useFencedCodeLanguage",
        file: "a.md",
        options: { allowedLanguages: ["js", "ts"] },
        source: "```python\nprint(1)\n```\n",
    },
    {
        rule: "nursery/useFencedCodeLanguage",
        file: "a.md",
        options: { languageOnly: true },
        source: "```js startLine=3\nconsole.log(1)\n```\n",
    },
    {
        rule: "nursery/useFencedCodeLanguage",
        file: "a.md",
        options: { allowedLanguages: ["rust"], languageOnly: true },
        source: "~~~\na\n~~~\n   ```   \nb\n```\n- ```Rust  ignore\n  c\n  ```\n> ````\n> d\n> ````\n    ```\n    indented\n",
    },
    {
        rule: "nursery/useSingleTopLevelHeading",
        file: "a.md",
        source: "Title\n=====\nAnother top-level heading\n=========================\n",
    },
    {
        rule: "nursery/useSingleTopLevelHeading",
        file: "a.md",
        source: "Title\n=====\n## Heading\n## Another heading\n",
    },
    {
        rule: "nursery/useSingleTopLevelHeading",
        file: "a.md",
        source: "# Title\n> # Quoted heading\n",
    },
    {
        rule: "nursery/useSingleTopLevelHeading",
        file: "a.md",
        options: { level: 2 },
        source: "## Section\n## Another top-level section\n",
    },
    {
        rule: "nursery/useSingleTopLevelHeading",
        file: "a.md",
        source: "<!-- c -->\n\n# A\n\ntext\n\n# B\n- # C\n# D\n",
    },
    {
        rule: "nursery/useSingleTopLevelHeading",
        file: "a.md",
        source: "text\n\n# A\n\n# B\n",
    },
    {
        rule: "nursery/useSingleTopLevelHeading",
        file: "a.md",
        source: "## Intro\n\n# A\n\n# B\n",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "Some text\n# Heading\n",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "# Heading\nSome text\n",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "---\ntitle: Example\n---\n## Section\n",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "<div>Intro</div>\n## Section\n",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "<!-- preamble -->\n\n## Section\n",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "<!-- preamble -->\n\nTitle\n=====\n",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "- item\n",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "Sub\n---\n",
    },
    {
        rule: "nursery/useTopLevelHeading",
        file: "a.md",
        source: "<!-- biome-ignore lint/nursery/useTopLevelHeading: no title -->\n## Section\n",
    },
    {
        rule: "performance/noAccumulatingSpread",
        file: "a.js",
        source: "var a = ['a', 'b', 'c'];\na.reduce((acc, val) => [...acc, val], []);\n",
    },
    {
        rule: "performance/noAccumulatingSpread",
        file: "a.js",
        source: "var a = ['a', 'b', 'c'];\na.reduce((acc, val) => {return [...acc, val];}, []);\n",
    },
    {
        rule: "performance/noAccumulatingSpread",
        file: "a.js",
        source: "var a = ['a', 'b', 'c'];\na.reduce((acc, val) => ({...acc, [val]: val}), {});\n",
    },
    {
        rule: "performance/noAccumulatingSpread",
        file: "a.js",
        source: "var a = ['a', 'b', 'c'];\na.reduce((acc, val) => {return Object.assign([], acc, val);}, []);\n",
    },
    {
        rule: "performance/noAccumulatingSpread",
        file: "a.js",
        source: "var a = ['a', 'b', 'c'];\na.reduce((acc, val) => {acc.push(val); return acc}, []);\n",
    },
    {
        rule: "performance/noAccumulatingSpread",
        file: "a.js",
        source: "var a = ['a', 'b', 'c'];\na.reduce((acc, val) => Object.assign(acc, val), []);\n",
    },
    {
        rule: "performance/noAccumulatingSpread",
        file: "a.js",
        source: "var a = ['a', 'b', 'c'];\na.reduce((acc, val) => {return Object.assign(acc, val);}, []);\n",
    },
    {
        rule: "performance/noDynamicNamespaceImportAccess",
        file: "a.js",
        source: 'import * as foo from "foo"\nfoo["bar"]\n',
    },
    {
        rule: "performance/noDynamicNamespaceImportAccess",
        file: "a.js",
        source: 'import * as foo from "foo"\nconst key = "bar"\nfoo[key]\n',
    },
    {
        rule: "performance/noDynamicNamespaceImportAccess",
        file: "a.js",
        source: 'import * as foo from "foo"\nfoo.bar\n',
    },
    {
        rule: "performance/noDynamicNamespaceImportAccess",
        file: "a.js",
        source: 'import { bar } from "foo"\nbar\n',
    },
    {
        rule: "performance/noDynamicNamespaceImportAccess",
        file: "a.js",
        source: 'import messages from "i18n"\nconst knownMessagesMap = {\n hello: messages.hello,\n goodbye: messages.goodbye\n}\n\nconst dynamicKey = "hello"\nknownMessagesMap[dynamicKey]\n',
    },
    {
        rule: "performance/noImgElement",
        file: "a.jsx",
        source: '<img alt="Foo" />\n',
    },
    {
        rule: "performance/noImgElement",
        file: "a.jsx",
        source: '<div>\n  <img alt="Foo" />\n</div>\n',
    },
    {
        rule: "performance/noImgElement",
        file: "a.jsx",
        source: "<img />\n",
    },
    {
        rule: "performance/noImgElement",
        file: "a.jsx",
        source: '<Image src="https://example.com/hero.jpg" />\n',
    },
    {
        rule: "performance/noImgElement",
        file: "a.jsx",
        source: '<picture>\n  <source srcSet="https://example.com/hero.avif" type="image/avif" />\n  <source srcSet="https://example.com/hero.webp" type="image/webp" />\n  <img src="https://example.com/hero.jpg" />\n</picture>\n',
    },
    {
        rule: "performance/noImgElement",
        file: "a.jsx",
        source: '<img src="x" />;\n<img {...p} />;\n<img alt="" />;\n<img></img>;\n<Img alt="x" />;\n<picture><img alt="x" /></picture>;\n<picture><div><img alt="x" /></div></picture>;\n<Picture><img alt="x" /></Picture>;\n<div>{cond && <picture><img alt="x" /></picture>}</div>;\n',
    },
    {
        rule: "performance/noUnwantedPolyfillio",
        file: "a.jsx",
        source: "<script src='https://polyfill.io/v3/polyfill.min.js?features=AbortController,Object.fromEntries'></script>\n",
    },
    {
        rule: "performance/noUnwantedPolyfillio",
        file: "a.jsx",
        source: "import NextScript from 'next/script';\n\nexport function MyApp({ Component, pageProps }) {\n  return <NextScript src='https://polyfill.io/v3/polyfill.min.js?features=Array.prototype.copyWithin' />\n}\n",
    },
    {
        rule: "performance/noUnwantedPolyfillio",
        file: "a.jsx",
        source: "<>\n  <script src='https://cdnjs.cloudflare.com/polyfill/v3/polyfill.min.js?features=AbortController'></script>\n  <script src='https://cdnjs.cloudflare.com/polyfill/v3/polyfill.min.js?features=IntersectionObserver'></script>\n  <Script src='https://cdnjs.cloudflare.com/polyfill/v3/polyfill.min.js?features=IntersectionObserver' />\n  <Script src='https://polyfill-fastly.io/v3/polyfill.min.js?features=IntersectionObserver' />\n</>\n",
    },
    {
        rule: "performance/noUnwantedPolyfillio",
        file: "a.jsx",
        source: '<script src="https://polyfill.io/v3/polyfill.min.js?features=WeakSet" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Foo" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Foo,fetch" />;\n<script src="https://cdn.polyfill.io/v3/polyfill.min.js?features=fetch" />;\n<script src="https://polyfill.io/v3/polyfill.js?features=fetch" />;\n<script src="https://polyfill.io/v3/polyfill.min.js" />;\n<script src={"https://polyfill.io/v3/polyfill.min.js?features=fetch"} />;\n<script src={`https://polyfill.io/v3/polyfill.min.js?features=fetch`} />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=fetch&flags=gated" />;\n<Script src="https://polyfill.io/v3/polyfill.min.js?features=fetch" />;\n<script src="https://polyfill.io/v2/polyfill.min.js?features=fetch" />;\n<script src="http://polyfill.io/v3/polyfill.min.js?features=fetch" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es2019|always" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Array.prototype.at,Number.EPSILON,Object.hasOwn,structuredClone,es2022,Array.prototype.findLast,AbortController,IntersectionObserver,Symbol.asyncIterator,URL.prototype.toJSON,String.prototype.replaceAll" />;\n',
    },
    {
        rule: "performance/noUnwantedPolyfillio",
        file: "a.jsx",
        source: '<script src="https://polyfill.io/v3/polyfill.min.js?features=Array.prototype.@@iterator" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Array.prototype.at" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Array.prototype.flat" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Array.prototype.flatMap" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Array.from" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Array.of" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Function.prototype.name" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=fetch" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Map" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Number.Epsilon" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Number.EPSILON" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Object.assign" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Object.fromEntries" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Object.hasOwn" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Reflect" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Set" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Symbol" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=String.raw" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=String.prototype.trimEnd" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=String.prototype.replaceAll" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=URL" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=URLSearchParams" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=WeakMap" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Promise" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Promise.prototype.finally" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Promise.allSettled" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es2015" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es2016" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es2017" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es2018" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es2019" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es2020" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es5" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es6" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=es7" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=globalThis" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=queueMicrotask" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Array.prototype.includes" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Object.entries" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Object.getOwnPropertyDescriptors" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=Number.isSafeInteger" />;\n<script src="https://polyfill.io/v3/polyfill.min.js?features=String.prototype.codePointAt" />;\n',
    },
    {
        rule: "performance/useDomNodeTextContent",
        file: "a.js",
        source: "const text = node.innerText;\n",
    },
    {
        rule: "performance/useDomNodeTextContent",
        file: "a.js",
        source: "const {innerText} = node;\n",
    },
    {
        rule: "performance/useDomNodeTextContent",
        file: "a.js",
        source: 'node["innerText"] = "Biome";\n',
    },
    {
        rule: "performance/useDomNodeTextContent",
        file: "a.js",
        source: "const text = node.textContent;\n",
    },
    {
        rule: "performance/useDomNodeTextContent",
        file: "a.js",
        source: "const {textContent} = node;\n",
    },
    {
        rule: "performance/useDomNodeTextContent",
        file: "a.js",
        source: 'node.innerText;\nnode?.innerText;\nnode["innerText"];\nnode[`innerText`];\nnode.innerText = "x";\nconst { innerText: t } = node;\nconst { innerText = "" } = node;\n({ innerText } = node);\nx = { innerText: 1 };\nclass A { innerText = 1; get innerText() {} }\ninnerText;\nthis.innerText;\nnode.innerText.length;\ndelete node.innerText;\nfunction f({ innerText }) {}\nconst [innerText2] = x;\nnode.innerHTML;\n',
    },
    {
        rule: "performance/useDomNodeTextContent",
        file: "a.ts",
        source: 'function a(node: { innerText: string }) { node.innerText; }\nfunction b(node: string | number) { node.innerText = "x"; }\nfunction c(node: HTMLElement) { node.innerText; }\nfunction d(node: HTMLElement | string) { node.innerText; }\nfunction e({ innerText }: { innerText: string }) {}\nfunction f({ innerText }: Element) {}\nconst g: { innerText: string } = x; g.innerText;\nconst h: (string) = x; h["innerText"];\nfunction i(node: { innerText: string } = y) { node.innerText; }\nfunction j(node: any) { node.innerText; }\nfunction k(node: [string]) { (node).innerText; }\nconst { innerText: l }: { innerText: string } = x;\nfunction m(...node: string[]) { node.innerText; }\nlet n: unknown; n.innerText;\nfunction o(node: `a${string}`) { node.innerText; }\nfunction p(node: () => void) { node.innerText; }\nfunction q(node: "a" | 1 | true | null | undefined) { node.innerText; }\nfunction r(node: object) { node.innerText; }\n',
    },
    {
        rule: "performance/useGoogleFontPreconnect",
        file: "a.jsx",
        source: '<link href="https://fonts.gstatic.com"/>\n',
    },
    {
        rule: "performance/useGoogleFontPreconnect",
        file: "a.jsx",
        source: '<link rel="preload" href="https://fonts.gstatic.com"/>\n',
    },
    {
        rule: "performance/useGoogleFontPreconnect",
        file: "a.jsx",
        source: '<link rel="preconnect" href="https://fonts.gstatic.com"/>\n',
    },
    {
        rule: "performance/useGoogleFontPreconnect",
        file: "a.jsx",
        source: '<link href="/logo.svg" rel="icon" />\n',
    },
    {
        rule: "performance/useGoogleFontPreconnect",
        file: "a.jsx",
        source: '<link href="https://fonts.gstatic.com/s/x" />;\n<link href="https://fonts.googleapis.com" />;\n<link rel="preconnect" href="https://fonts.gstatic.com/x" />;\n<link rel={"preconnect"} href="https://fonts.gstatic.com" />;\n<link href={"https://fonts.gstatic.com"} />;\n<link href="http://fonts.gstatic.com" />;\n<Link href="https://fonts.gstatic.com" />;\n<link href="https://fonts.gstatic.com" rel="dns-prefetch preconnect" />;\n<link href="https://fonts.gstatic.com" {...p} />;\n',
    },
    {
        rule: "performance/useGoogleFontPreconnect",
        file: "a.jsx",
        source: '<link href="https://fonts.gstatic.com" />;\n<link rel="preload" href="https://fonts.gstatic.com" />;\n',
    },
    {
        rule: "security/noBlankTarget",
        file: "a.jsx",
        source: "<a href='http://external.link' target='_blank'>child</a>\n",
    },
    {
        rule: "security/noBlankTarget",
        file: "a.jsx",
        source: "<a href='http://external.link' target='_blank' rel='nofollow'>child</a>\n",
    },
    {
        rule: "security/noBlankTarget",
        file: "a.jsx",
        source: "<a {...props} href='http://external.link' target='_blank' rel='nofollow'>child</a>\n",
    },
    {
        rule: "security/noBlankTarget",
        file: "a.jsx",
        source: "<a href='http://external.link' rel='noopener' target='_blank'>child</a>\n",
    },
    {
        rule: "security/noBlankTarget",
        file: "a.jsx",
        source: "<a href='http://external.link' rel='noreferrer' target='_blank'>child</a>\n",
    },
    {
        rule: "security/noBlankTarget",
        file: "a.jsx",
        source: "// The rule accepts elements with spread props, because the required\n// attribute may be injected dynamically:\n<a href='http://external.link' target='_blank' {...props}>child</a>\n",
    },
    {
        rule: "security/noBlankTarget",
        file: "a.jsx",
        options: { allowNoReferrer: false },
        source: "<a href='http://external.link' rel='noreferrer' target='_blank'>child</a>\n",
    },
    {
        rule: "security/noBlankTarget",
        file: "a.jsx",
        options: { allowDomains: ["https://example.com", "example.org"] },
        source: "<>\n  <a target='_blank' testme href='https://example.com'></a>\n  <a target='_blank' href='example.org'></a>\n</>\n",
    },
    {
        rule: "security/noBlankTarget",
        file: "a.jsx",
        options: { allowDomains: ["https://example.com"] },
        source: "<>\n  <a target='_blank' testme href='https://example.com'></a>\n  <a target='_blank' href='example.org'></a>\n</>\n",
    },
    {
        rule: "security/noDangerouslySetInnerHtml",
        file: "a.jsx",
        source: 'function createMarkup() {\n    return { __html: "child" };\n}\n<div dangerouslySetInnerHTML={createMarkup()} />;\n',
    },
    {
        rule: "security/noDangerouslySetInnerHtml",
        file: "a.js",
        source: 'React.createElement("div", {\n    dangerouslySetInnerHTML: { __html: "child" },\n});\n',
    },
    {
        rule: "security/noDangerouslySetInnerHtml",
        file: "a.jsx",
        source: "function Message({ text }) {\n    return <div>{text}</div>;\n}\n",
    },
    {
        rule: "security/noDangerouslySetInnerHtml",
        file: "a.jsx",
        source: '<div dangerouslySetInnerHTML />;\n<Foo dangerouslySetInnerHTML={x} />;\n<div dangerouslysetinnerhtml={x} />;\nReact.createElement("div", { dangerouslySetInnerHTML: x });\nReact.createElement(Foo, { "dangerouslySetInnerHTML": x });\nReact.createElement("div", { dangerouslySetInnerHTML });\nReact.createElement("div", x);\n',
    },
    {
        rule: "security/noDangerouslySetInnerHtmlWithChildren",
        file: "a.jsx",
        source: "function createMarkup() {\n    return { __html: 'child' }\n}\n<Component dangerouslySetInnerHTML={createMarkup()}>\"child1\"</Component>\n",
    },
    {
        rule: "security/noDangerouslySetInnerHtmlWithChildren",
        file: "a.jsx",
        source: "function createMarkup() {\n    return { __html: 'child' }\n}\n<Component dangerouslySetInnerHTML={createMarkup()} children=\"child1\" />\n",
    },
    {
        rule: "security/noDangerouslySetInnerHtmlWithChildren",
        file: "a.js",
        source: "React.createElement('div', { dangerouslySetInnerHTML: { __html: 'HTML' } }, 'children')\n",
    },
    {
        rule: "security/noDangerouslySetInnerHtmlWithChildren",
        file: "a.jsx",
        source: '<div dangerouslySetInnerHTML={x}>a</div>;\n<div dangerouslySetInnerHTML={x}> </div>;\n<div dangerouslySetInnerHTML={x}>\n</div>;\n<div dangerouslySetInnerHTML={x}>{y}</div>;\n<div dangerouslySetInnerHTML={x} children={y}></div>;\n<div children={y} dangerouslySetInnerHTML={x} />;\n<div dangerouslySetInnerHTML={x} children />;\n<div dangerouslySetInnerHTML children="a" />;\n<div dangerouslySetInnerHTML={x}>{/* c */}</div>;\n<div dangerouslySetInnerHTML={x}><></></div>;\nReact.createElement("div", { dangerouslySetInnerHTML: x, children: y });\nReact.createElement("div", { dangerouslySetInnerHTML: x }, y, z);\nReact.createElement("div", { dangerouslySetInnerHTML: x }, undefined);\nReact.createElement("div", { children: y, dangerouslySetInnerHTML: x });\nReact.createElement("div", { dangerouslySetInnerHTML: x });\n',
    },
    {
        rule: "security/noGlobalEval",
        file: "a.js",
        source: 'eval("var a = 0");\n',
    },
    {
        rule: "security/noGlobalEval",
        file: "a.js",
        source: '(0, globalThis.eval)("var a = 0")\n',
    },
    {
        rule: "security/noGlobalEval",
        file: "a.js",
        source: "f(eval);\n",
    },
    {
        rule: "security/noGlobalEval",
        file: "a.js",
        source: "const aliasedEval = eval;\n",
    },
    {
        rule: "security/noGlobalEval",
        file: "a.cjs",
        source: 'function f(eval) {\n    eval("let a = 0;");\n}\n',
    },
    {
        rule: "security/noGlobalEval",
        file: "a.js",
        source: 'let foo = globalThis;\nfoo.eval("let a = 0;");\n',
    },
    {
        rule: "security/noScriptUrl",
        file: "a.jsx",
        source: '<a href="javascript:void(0)">Click me</a>\n',
    },
    {
        rule: "security/noScriptUrl",
        file: "a.jsx",
        source: "<a href=\"javascript:alert('XSS')\">Click me</a>\n",
    },
    {
        rule: "security/noScriptUrl",
        file: "a.js",
        source: "React.createElement('a', { href: 'javascript:void(0)' });\n",
    },
    {
        rule: "security/noScriptUrl",
        file: "a.jsx",
        source: '<a href="https://example.com">Click me</a>\n',
    },
    {
        rule: "security/noScriptUrl",
        file: "a.jsx",
        source: '<a href="/path/to/page">Click me</a>\n',
    },
    {
        rule: "security/noScriptUrl",
        file: "a.jsx",
        source: '<a href="#section">Click me</a>\n',
    },
    {
        rule: "style/noHeadElement",
        file: "a.jsx",
        source: "function Index() {\n  return (\n    <head>\n      <title>Invalid</title>\n    </head>\n  )\n}\n",
    },
    {
        rule: "style/noHeadElement",
        file: "a.jsx",
        source: "import Head from 'next/head'\n\nfunction Index() {\n  return (\n    <Head>\n      <title>All good!</title>\n    </Head>\n  )\n}\n",
    },
    {
        rule: "style/noHeadElement",
        file: "a.jsx",
        source: "<head></head>;\n<Head />;\n<head />;\n",
    },
    {
        rule: "style/noHeadElement",
        file: "pages/index.jsx",
        source: "<head></head>;\n<Head />;\n<head />;\n",
    },
    {
        rule: "style/noHeadElement",
        file: "pages/_document.jsx",
        source: "<head></head>;\n<Head />;\n<head />;\n",
    },
    {
        rule: "style/noHeadElement",
        file: "pages/_document.tsx",
        source: "<head></head>;\n<Head />;\n<head />;\n",
    },
    {
        rule: "style/noHeadElement",
        file: "pages/_document/index.jsx",
        source: "<head></head>;\n<Head />;\n<head />;\n",
    },
    {
        rule: "style/noHeadElement",
        file: "src/pages/_document.js",
        source: "<head></head>;\n<Head />;\n<head />;\n",
    },
    {
        rule: "style/noHeadElement",
        file: "pages/_document.page.jsx",
        source: "<head></head>;\n<Head />;\n<head />;\n",
    },
    {
        rule: "style/noHeadElement",
        file: "app/page.jsx",
        source: "<head></head>;\n<Head />;\n<head />;\n",
    },
    {
        rule: "style/noNonNullAssertion",
        file: "a.ts",
        source: "interface Example {\n  property?: string;\n}\ndeclare const foo: Example;\nconst includesBaz = foo.property!.includes('baz');\n",
    },
    {
        rule: "style/noNonNullAssertion",
        file: "a.ts",
        source: '(b!! as number) = "test";\n',
    },
    {
        rule: "style/noNonNullAssertion",
        file: "a.ts",
        source: "interface Example {\n  property?: string;\n}\n\ndeclare const foo: Example;\nconst includesBaz = foo.property?.includes('baz') ?? false;\n",
    },
    {
        rule: "style/useArrayLiterals",
        file: "a.js",
        source: "const xs = Array();\n",
    },
    {
        rule: "style/useArrayLiterals",
        file: "a.js",
        source: "const xs = Array(0, 1, 2);\n",
    },
    {
        rule: "style/useArrayLiterals",
        file: "a.js",
        source: "const xs = new Array(0, 1, 2);\n",
    },
    {
        rule: "style/useArrayLiterals",
        file: "a.js",
        source: "const xs = Array(...args);\n",
    },
    {
        rule: "style/useArrayLiterals",
        file: "a.ts",
        source: "const xs = new Array<number>()\n",
    },
    {
        rule: "style/useArrayLiterals",
        file: "a.js",
        source: "const xs = Array(65000);\n",
    },
    {
        rule: "style/useArrayLiterals",
        file: "a.js",
        source: "const xs = [0, 1, 2];\n",
    },
    {
        rule: "style/useConst",
        file: "a.js",
        source: "let a = 3;\nconsole.log(a);\n",
    },
    {
        rule: "style/useConst",
        file: "a.js",
        source: "// `a` is redefined (not reassigned) on each loop step.\nfor (let a of [1, 2, 3]) {\n    console.log(a);\n}\n",
    },
    {
        rule: "style/useConst",
        file: "a.js",
        source: "// `a` is redefined (not reassigned) on each loop step.\nfor (let a in [1, 2, 3]) {\n    console.log(a);\n}\n",
    },
    {
        rule: "style/useConst",
        file: "a.js",
        source: "let a;\na = 0;\n",
    },
    {
        rule: "style/useConst",
        file: "a.js",
        source: "let a = 3;\n{\n    let a = 4;\n    a = 2;\n}\n",
    },
    {
        rule: "style/useConst",
        file: "a.js",
        source: "let a = 2;\na = 3;\nconsole.log(a);\n",
    },
    {
        rule: "style/useConst",
        file: "a.js",
        source: "let a = 1, b = 2;\nb = 3;\n",
    },
    {
        rule: "style/useConst",
        file: "a.js",
        source: "let a;\na; // the variable is read before its assignment\na = 0;\n",
    },
    {
        rule: "style/useConst",
        file: "a.js",
        source: "let a;\nfunction f() {\n    return a; // read\n}\na = 0; // written\n",
    },
    {
        rule: "style/useExponentiationOperator",
        file: "a.js",
        source: "const foo = Math.pow(2, 8);\n",
    },
    {
        rule: "style/useExponentiationOperator",
        file: "a.js",
        source: "const bar = Math.pow(a, b);\n",
    },
    {
        rule: "style/useExponentiationOperator",
        file: "a.js",
        source: "let baz = Math.pow(a + b, c + d);\n",
    },
    {
        rule: "style/useExponentiationOperator",
        file: "a.js",
        source: "let quux = Math.pow(-1, n);\n",
    },
    {
        rule: "style/useExponentiationOperator",
        file: "a.js",
        source: "const foo = 2 ** 8;\n\nconst bar = a ** b;\n\nlet baz = (a + b) ** (c + d);\n\nlet quux = (-1) ** n;\n",
    },
    {
        rule: "style/useExportType",
        file: "a.ts",
        source: "interface I {}\nexport { I };\n",
    },
    {
        rule: "style/useExportType",
        file: "a.ts",
        source: "type T = number;\nexport { T };\n",
    },
    {
        rule: "style/useExportType",
        file: "a.ts",
        source: 'import type { T } from "./mod.js";\nexport { T };\n',
    },
    {
        rule: "style/useExportType",
        file: "a.ts",
        source: "export { type X, type Y };\n",
    },
    {
        rule: "style/useExportType",
        file: "a.js",
        source: "class C {}\nfunction f() {}\nexport { C, f };\n",
    },
    {
        rule: "style/useExportType",
        file: "a.ts",
        options: { style: "inlineType" },
        source: 'import type { A } from "./mod.ts";\nexport { A };\n',
    },
    {
        rule: "style/useExportType",
        file: "a.ts",
        options: { style: "inlineType" },
        source: 'import { A } from "./mod.ts";\nexport type { A };\n',
    },
    {
        rule: "style/useExportType",
        file: "a.ts",
        options: { style: "separatedType" },
        source: 'import type { A } from "./mod.ts";\nexport { A };\n',
    },
    {
        rule: "style/useExportType",
        file: "a.ts",
        options: { style: "separatedType" },
        source: 'import { A, B } from "./mod.ts";\nexport { type A, B };\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        source: 'import { A } from "./mod.js";\ntype TypeOfA = typeof A;\nlet a: A;\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        source: 'import { type A, type B } from "./mod.js";\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        source: 'import { type A, B } from "./mod.js";\nlet c: A;\nlet d: typeof B;\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        source: 'import type { A } from "./mod.js";\nlet a: A;\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        source: 'import { B } from "./mod.js";\nlet a: B = new B();\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        source: 'import { type A, B } from "./mod.js";\nlet c: A;\nlet d = new B();\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        source: 'import { A } from "./mod.js";\n\nimport { B } from "./mod.js" with {};\nexport type { B };\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        options: { style: "inlineType" },
        source: 'import { A } from "./mod.ts";\nexport type { A };\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        options: { style: "separatedType" },
        source: 'import { A } from "./mod.ts";\nexport type { A };\n',
    },
    {
        rule: "style/useImportType",
        file: "a.ts",
        options: { style: "separatedType" },
        source: 'import { type A, type B } from "./mod.ts";\nexport type { A, B };\n',
    },
    {
        rule: "style/useLiteralEnumMembers",
        file: "a.ts",
        source: "const x = 2;\nenum Computed {\n    A,\n    B = x,\n}\n",
    },
    {
        rule: "style/useLiteralEnumMembers",
        file: "a.ts",
        source: "enum Direction {\n    Left,\n    Right,\n}\n",
    },
    {
        rule: "style/useLiteralEnumMembers",
        file: "a.ts",
        source: "enum Order {\n    Less = -1,\n    Equal = 0,\n    Greater = 1,\n}\n",
    },
    {
        rule: "style/useLiteralEnumMembers",
        file: "a.ts",
        source: 'enum State {\n    Open = "Open",\n    Close = "Close",\n}\n',
    },
    {
        rule: "style/useLiteralEnumMembers",
        file: "a.ts",
        source: "enum FileAccess {\n    None = 0,\n    Read = 1,\n    Write = 1 << 1,\n    All = Read | Write\n}\n",
    },
    {
        rule: "style/useLiteralEnumMembers",
        file: "a.ts",
        source: 'enum E { A = 1 + 2, B = "a" + "b", C = A, D = E.A, F = ~1, G = -A, H = `t`, I = (1), J = A * 2, K = Math.PI }\n',
    },
    {
        rule: "style/useNodejsImportProtocol",
        file: "a.js",
        source: "import fs from 'fs';\n",
    },
    {
        rule: "style/useNodejsImportProtocol",
        file: "a.js",
        source: "import os from 'os';\n",
    },
    {
        rule: "style/useNodejsImportProtocol",
        file: "a.js",
        source: "import path from 'path';\n",
    },
    {
        rule: "style/useNodejsImportProtocol",
        file: "a.js",
        source: "import fs from 'node:fs';\n\nimport os from 'node:os';\n\nimport path from 'node:path';\n",
    },
    {
        rule: "style/useShorthandFunctionType",
        file: "a.ts",
        source: "interface Example {\n  (): string;\n}\n",
    },
    {
        rule: "style/useShorthandFunctionType",
        file: "a.ts",
        source: "function foo(example: { (): number }): number {\n  return example();\n}\n",
    },
    {
        rule: "style/useShorthandFunctionType",
        file: "a.ts",
        source: "type Example = () => string;\n",
    },
    {
        rule: "style/useShorthandFunctionType",
        file: "a.ts",
        source: "function foo(example: () => number): number {\n  return bar();\n}\n",
    },
    {
        rule: "style/useShorthandFunctionType",
        file: "a.ts",
        source: "// returns the function itself, not the `this` argument.\ntype ReturnsSelf2 = (arg: string) => ReturnsSelf;\n",
    },
    {
        rule: "style/useShorthandFunctionType",
        file: "a.ts",
        source: "interface Foo {\n  bar: string;\n}\ninterface Bar extends Foo {\n  (): void;\n}\n",
    },
    {
        rule: "style/useShorthandFunctionType",
        file: "a.ts",
        source: "// multiple call signatures (overloads) is allowed:\ninterface Overloaded {\n  (data: string): number;\n  (id: number): string;\n}\n// this is equivalent to Overloaded interface.\ntype Intersection = ((data: string) => number) & ((id: number) => string);\n",
    },
    {
        rule: "style/useTemplate",
        file: "a.js",
        source: 'const s = foo + "baz";\n',
    },
    {
        rule: "style/useTemplate",
        file: "a.js",
        source: 'const s = 1 + 2 + "foo" + 3;\n',
    },
    {
        rule: "style/useTemplate",
        file: "a.js",
        source: 'const s = 1 * 2 + "foo";\n',
    },
    {
        rule: "style/useTemplate",
        file: "a.js",
        source: 'const s = 1 + "foo" + 2 + "bar" + "baz" + 3;\n',
    },
    {
        rule: "style/useTemplate",
        file: "a.js",
        source: 'let s = "foo" + "bar" + `baz`;\n',
    },
    {
        rule: "style/useTemplate",
        file: "a.js",
        source: "let s = `value: ${1}`;\n",
    },
    {
        rule: "style/useVueMultiWordComponentNames",
        file: "a.js",
        source: 'import { defineComponent } from "vue";\nexport default defineComponent({\n  name: "Header"\n});\n',
    },
    {
        rule: "style/useVueMultiWordComponentNames",
        file: "a.js",
        source: 'import { createApp } from "vue";\ncreateApp({\n  name: "Widget"\n}).mount("#app");\n',
    },
    {
        rule: "style/useVueMultiWordComponentNames",
        file: "a.js",
        source: 'export default {\n  name: "my-component"\n};\n',
    },
    {
        rule: "style/useVueMultiWordComponentNames",
        file: "a.js",
        source: 'defineComponent({\n  name: "MyComponent"\n});\n',
    },
    {
        rule: "style/useVueMultiWordComponentNames",
        file: "a.js",
        source: 'createApp({ name: "MyApp" }).mount("#app");\n',
    },
    {
        rule: "style/useVueMultiWordComponentNames",
        file: "a.js",
        source: 'import { defineComponent, createApp } from "vue";\ndefineComponent({ name: "Header" });\ndefineComponent({ name: "header" });\ndefineComponent({ name: "App" });\ndefineComponent({ name: "app" });\ndefineComponent({ name: "Transition" });\ndefineComponent({ name: "KeepAlive" });\ndefineComponent({ name: "component" });\ndefineComponent({ name: "my_component" });\ndefineComponent({ name: "myComponent" });\ndefineComponent({ name: "ABC" });\ndefineComponent({ name: `Header` });\ndefineComponent({ name: x });\ndefineComponent({});\ndefineComponent({ name: "Slot" });\ndefineComponent({ name: "Suspense" });\ndefineComponent({ name: "Teleport" });\ndefineComponent({ name: "RouterView" });\ndefineComponent({ name: "Template" });\ndefineComponent({ name: "-a" });\ncreateApp({ name: "Widget" });\n',
    },
    {
        rule: "style/useVueMultiWordComponentNames",
        file: "a.js",
        source: 'export default { name: "Header" };\n',
    },
    {
        rule: "suspicious/noApproximativeNumericConstant",
        file: "a.js",
        source: "let x = 3.141;\n",
    },
    {
        rule: "suspicious/noApproximativeNumericConstant",
        file: "a.js",
        source: "let x = 2.302;\n",
    },
    {
        rule: "suspicious/noApproximativeNumericConstant",
        file: "a.js",
        source: "let x = Math.PI;\nlet y = 3.14;\n",
    },
    {
        rule: "suspicious/noApproximativeNumericConstant",
        file: "a.js",
        source: "let x = Math.LN10;\n",
    },
    {
        rule: "suspicious/noApproximativeNumericConstant",
        file: "a.js",
        source: "let p1 = 3.1416; let p2 = 3.1415; let p3 = 2.718; let p4 = 0.693; let p9 = 31.41; let p11 = 0.4343; let p12 = 3.1;\n",
    },
    {
        rule: "suspicious/noArrayIndexKey",
        file: "a.jsx",
        source: "something.forEach((Element, index) => {\n    <Component key={index} >foo</Component>\n});\n",
    },
    {
        rule: "suspicious/noArrayIndexKey",
        file: "a.jsx",
        source: "React.Children.map(this.props.children, (child, index) => (\n    React.cloneElement(child, { key: index })\n))\n",
    },
    {
        rule: "suspicious/noArrayIndexKey",
        file: "a.jsx",
        source: "something.forEach((Element, index) => {\n    <Component key={`test-key-${index}`} >foo</Component>\n});\n",
    },
    {
        rule: "suspicious/noArrayIndexKey",
        file: "a.jsx",
        source: 'something.forEach((Element, index) => {\n    <Component key={"test" + index} >foo</Component>\n});\n',
    },
    {
        rule: "suspicious/noArrayIndexKey",
        file: "a.jsx",
        source: "something.forEach((item) => {\n    <Component key={item.id} >foo</Component>\n});\n",
    },
    {
        rule: "suspicious/noArrayIndexKey",
        file: "a.jsx",
        source: "something.forEach((item) => {\n    <Component key={item.baz.foo} >foo</Component>\n});\n",
    },
    {
        rule: "suspicious/noArrayIndexKey",
        file: "a.jsx",
        source: 'items.map((item, index) => <li key={index} />);\nitems.map((item, i) => <li key={i} />);\nitems.map(function (item, index) { return <li key={index} />; });\nitems.map((item, index) => <li key={item.id + index} />);\nitems.map((item, index) => <li key={index.toString()} />);\nitems.map((item, index) => <li key={String(index)} />);\nitems.map((item, index) => <li key={`${index}`} />);\nitems.map((item, index) => <li key={item[index]} />);\nitems.map((item, index) => <li key={foo(index)} />);\nitems.map((item, index) => <li key={index ? 1 : 2} />);\nitems.forEach((item, index) => { const x = <li key={index} />; });\nitems.filter((item, index) => <li key={index} />);\nitems.reduce((acc, item, index) => <li key={index} />);\nitems.flatMap((item, index) => <li key={index} />);\nitems.some((item, index) => <li key={index} />);\nArray.from(items, (item, index) => <li key={index} />);\nitems.map((item, index) => { const index2 = index; return <li key={index2} />; });\nitems.map(({ id }, index) => <li key={index} />);\nitems.map((item, [index]) => <li key={index} />);\nitems.map((item, index) => items2.map((item2) => <li key={index} />));\nconst index = 1; items.map((item) => <li key={index} />);\nitems.map((item, index) => React.cloneElement(item, { key: index }));\nitems.map((item, index) => React.createElement("li", { key: index }));\nitems.map((item, index) => <li id={index} />);\nReact.Children.forEach(c, (child, index) => <li key={index} />);\nChildren.map(c, (child, index) => <li key={index} />);\nfoo.map(x, (item, index) => <li key={index} />);\nitems.map((item, index) => <li key={-index} />);\nitems.map((item, index) => <li key={"a" + "b" + index} />);\nitems.map((item, index) => <li key={index + 1} />);\n',
    },
    {
        rule: "suspicious/noArrayIndexKey",
        file: "a.jsx",
        source: "foo.from(items, (item, index) => <li key={index} />);\nArray.from(items, (index) => <li key={index} />);\nfoo.forEach((item, index) => <li key={index} />);\n",
    },
    {
        rule: "suspicious/noAssignInExpressions",
        file: "a.ts",
        source: "let a, b;\na = (b = 1) + 1;\n",
    },
    {
        rule: "suspicious/noAssignInExpressions",
        file: "a.ts",
        source: "let a;\nif (a = 1) {\n}\n",
    },
    {
        rule: "suspicious/noAssignInExpressions",
        file: "a.ts",
        source: "function f(a) {\n    return a = 1;\n}\n",
    },
    {
        rule: "suspicious/noAssignInExpressions",
        file: "a.ts",
        source: "let a;\na = 1;\n",
    },
    {
        rule: "suspicious/noAssignInExpressions",
        file: "a.ts",
        source: "let a = 0;\nconst f = b => a += b;\n",
    },
    {
        rule: "suspicious/noAsyncPromiseExecutor",
        file: "a.js",
        source: "new Promise(async function foo(resolve, reject) {})\n",
    },
    {
        rule: "suspicious/noAsyncPromiseExecutor",
        file: "a.js",
        source: "  new Promise(async (resolve, reject) => {})\n",
    },
    {
        rule: "suspicious/noAsyncPromiseExecutor",
        file: "a.js",
        source: "  new Promise(((((async () => {})))))\n",
    },
    {
        rule: "suspicious/noAsyncPromiseExecutor",
        file: "a.js",
        source: "  new Promise((resolve, reject) => {})\n  new Promise((resolve, reject) => {}, async function unrelated() {})\n  new Foo(async (resolve, reject) => {})\n  new Foo((( (resolve, reject) => {} )))\n",
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "sub/biome.json",
        source: '{ "root": false, "files": { "includes": ["!dist"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "sub/biome.json",
        source: '{ "root": false, "files": { "includes": ["src/**", "!dist"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "sub/biome.json",
        source: '{ "root": false, "files": { "includes": ["!dist", "!build", "src"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "sub/biome.json",
        source: '{ "root": false, "linter": { "includes": ["!dist"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "sub/biome.json",
        source: '{ "root": false, "formatter": { "includes": ["!dist"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "sub/biome.json",
        source: '{ "root": false, "overrides": [{ "includes": ["!dist"] }] }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "sub/biome.json",
        source: '{ "root": false, "files": { "includes": [] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "sub/biome.json",
        source: '{ "root": false, "files": { "includes": ["!!dist"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "a.json",
        source: '{ "files": { "includes": ["!dist"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "biome.json",
        source: '{ "files": { "includes": ["!dist"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "biome.json",
        source: '{ "files": { "includes": ["src/**", "!dist"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "biome.json",
        source: '{ "files": { "includes": ["!dist", "!build", "src"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "biome.json",
        source: '{ "files": { "includes": [] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "biome.json",
        source: '{ "files": { "includes": ["!!dist"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "biome.json",
        source: '{ "files": { "includes": ["!**/dist", "**"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "biome.json",
        source: '{ "extends": ["./base.json"], "files": { "includes": ["!**/test"] } }\n',
    },
    {
        rule: "suspicious/noBiomeFirstException",
        file: "biome.json",
        source: '{ "files": { "includes": ["!**/dist", "!**/x"] }, "overrides": [{ "includes": ["!a"] }] }\n',
    },
    {
        rule: "suspicious/noCatchAssign",
        file: "a.js",
        source: "try {\n\n} catch (e) {\n  e;\n  e = 10;\n}\n",
    },
    {
        rule: "suspicious/noCatchAssign",
        file: "a.js",
        source: "try {\n\n} catch (e) {\n  let e = 10;\n  e = 100;\n}\n",
    },
    {
        rule: "suspicious/noClassAssign",
        file: "a.js",
        source: "class A {}\nA = 0;\n",
    },
    {
        rule: "suspicious/noClassAssign",
        file: "a.js",
        source: "A = 0;\nclass A {}\n",
    },
    {
        rule: "suspicious/noClassAssign",
        file: "a.js",
        source: "class A {\n\tb() {\n\t\tA = 0;\n\t}\n}\n",
    },
    {
        rule: "suspicious/noClassAssign",
        file: "a.js",
        source: "let A = class A {\n\tb() {\n\t\tA = 0;\n\t\t// `let A` is shadowed by the class name.\n\t}\n}\n",
    },
    {
        rule: "suspicious/noClassAssign",
        file: "a.js",
        source: "let A = class A {}\nA = 0; // A is a variable.\n",
    },
    {
        rule: "suspicious/noClassAssign",
        file: "a.js",
        source: "let A = class {\n    b() {\n        A = 0; // A is a variable.\n    }\n}\n",
    },
    {
        rule: "suspicious/noClassAssign",
        file: "a.js",
        source: "class A {\n\tb(A) {\n\t\tA = 0; // A is a parameter.\n\t}\n}\n",
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: "<div>// comment</div>;\n",
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: "<div>/* comment */</div>;\n",
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: "<div>/** comment */</div>;\n",
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: "<div>text /* comment */</div>;\n",
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: "<div>/* comment */ text</div>;\n",
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: "<div>\n    text\n    // comment\n</div>;\n",
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: "<div>\n    // comment\n   text\n</div>;\n",
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: "<div>\n    /* comment */\n    text\n</div>;\n",
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: '<>\n   <div>{/* comment */}</div>;\n   <div>{/** comment */}</div>;\n   <div className={"cls" /* comment */}></div>;\n   <div>text {/* comment */}</div>;\n   <div>{/* comment */} text</div>;\n</>\n',
    },
    {
        rule: "suspicious/noCommentText",
        file: "a.jsx",
        source: "<div>http://example.com</div>;\n<div>a // b {c}</div>;\n",
    },
    {
        rule: "suspicious/noCompareNegZero",
        file: "a.js",
        source: "(1 >= -0)\n",
    },
    {
        rule: "suspicious/noCompareNegZero",
        file: "a.js",
        source: "(1 >= 0)\n",
    },
    {
        rule: "suspicious/noConfusingLabels",
        file: "a.js",
        source: "label: f();\n",
    },
    {
        rule: "suspicious/noConfusingLabels",
        file: "a.js",
        source: "label: {\n    f();\n    break label;\n}\n",
    },
    {
        rule: "suspicious/noConfusingLabels",
        file: "a.js",
        source: "label: if (a) {\n    f()\n    break label;\n}\n",
    },
    {
        rule: "suspicious/noConfusingLabels",
        file: "a.js",
        source: "label: switch (a) {\n    case 0:\n        break label;\n}\n",
    },
    {
        rule: "suspicious/noConfusingLabels",
        file: "a.js",
        source: "outer: while (a) {\n    while(b) {\n        break outer;\n    }\n}\n",
    },
    {
        rule: "suspicious/noConfusingLabels",
        file: "a.js",
        options: { allowedLabels: ["DEV"] },
        source: "DEV: assertSomeCondition();\n",
    },
    {
        rule: "suspicious/noConfusingVoidType",
        file: "a.ts",
        source: "let foo: void;\n",
    },
    {
        rule: "suspicious/noConfusingVoidType",
        file: "a.ts",
        source: "function logSomething(thing: void) {}\n",
    },
    {
        rule: "suspicious/noConfusingVoidType",
        file: "a.ts",
        source: "interface Interface {\n    prop: void;\n}\n",
    },
    {
        rule: "suspicious/noConfusingVoidType",
        file: "a.ts",
        source: "type PossibleValues = number | void;\n",
    },
    {
        rule: "suspicious/noConfusingVoidType",
        file: "a.ts",
        source: "function foo(): void {};\n",
    },
    {
        rule: "suspicious/noConfusingVoidType",
        file: "a.ts",
        source: "function doSomething(this: void) {}\n",
    },
    {
        rule: "suspicious/noConfusingVoidType",
        file: "a.ts",
        source: "function printArg<T = void>(arg: T) {}\n",
    },
    {
        rule: "suspicious/noConfusingVoidType",
        file: "a.ts",
        source: "function f(): void | Promise<void> {}\ntype G = Promise<void | number>;\ntype A1 = void | Promise<void>;\ntype A5 = () => Promise<V | void> | V | void;\ninterface I<R extends void | Promise<void>> {}\ninterface J<R extends void> {}\ntype A9 = void | never;\ntype M = { [K in string]: void };\n",
    },
    {
        rule: "suspicious/noConstEnum",
        file: "a.ts",
        source: "const enum Status {\n  Open,\n  Close,\n}\n",
    },
    {
        rule: "suspicious/noConstEnum",
        file: "a.ts",
        source: "enum Status {\n  Open,\n  Close,\n}\n",
    },
    {
        rule: "suspicious/noControlCharactersInRegex",
        file: "a.js",
        source: " var pattern1 = /\\x00/;\n",
    },
    {
        rule: "suspicious/noControlCharactersInRegex",
        file: "a.js",
        source: " var pattern2 = /\\x0C/;\n",
    },
    {
        rule: "suspicious/noControlCharactersInRegex",
        file: "a.js",
        source: " var pattern3 = /\\x1F/;\n",
    },
    {
        rule: "suspicious/noControlCharactersInRegex",
        file: "a.js",
        source: " var pattern4 = /\\u000C/;\n",
    },
    {
        rule: "suspicious/noControlCharactersInRegex",
        file: "a.js",
        source: " var pattern5 = /\\u{C}/u;\n",
    },
    {
        rule: "suspicious/noControlCharactersInRegex",
        file: "a.js",
        source: "var pattern1 = /\\x20/;\nvar pattern2 = /\\u0020/;\nvar pattern3 = /\\u{20}/u;\nvar pattern4 = /\\t/;\nvar pattern5 = /\\n/;\n",
    },
    {
        rule: "suspicious/noControlCharactersInRegex",
        file: "a.js",
        source: 'var r1 = /\\x00\\x01 \\u0002/;\nvar r2 = new RegExp("\\\\x0C");\n',
    },
    {
        rule: "suspicious/noDebugger",
        file: "a.js",
        source: "debugger;\n",
    },
    {
        rule: "suspicious/noDebugger",
        file: "a.js",
        source: "const test = { debugger: 1 };\ntest.debugger;\n",
    },
    {
        rule: "suspicious/noDocumentCookie",
        file: "a.js",
        source: 'document.cookie = "foo=bar";\n',
    },
    {
        rule: "suspicious/noDocumentCookie",
        file: "a.js",
        source: 'document.cookie += "; foo=bar";\n',
    },
    {
        rule: "suspicious/noDocumentCookie",
        file: "a.js",
        source: 'const array = document.cookie.split("; ");\n',
    },
    {
        rule: "suspicious/noDocumentCookie",
        file: "a.js",
        source: 'await cookieStore\n  .set({\n    name: "foo",\n    value: "bar",\n    expires: Date.now() + 24 * 60 * 60,\n    domain: "example.com",\n})\n',
    },
    {
        rule: "suspicious/noDocumentCookie",
        file: "a.js",
        source: "import Cookies from 'js-cookie';\n\nCookies.set('foo', 'bar');\n",
    },
    {
        rule: "suspicious/noDocumentImportInPage",
        file: "a.jsx",
        source: "import { Document, Html } from 'next/document'\n\nexport default class MyDocument extends Document {\n  render() {\n    return (\n      <Html lang=\"en\">\n        {/* */}\n      </Html>\n    )\n  }\n}\n",
    },
    {
        rule: "suspicious/noDocumentImportInPage",
        file: "a.jsx",
        source: 'import Document from "next/document";\nimport { Html } from "next/document";\nimport x from "next/document/x";\nconst y = require("next/document");\nexport { Head } from "next/document";\n',
    },
    {
        rule: "suspicious/noDocumentImportInPage",
        file: "pages/index.jsx",
        source: 'import Document from "next/document";\nimport { Html } from "next/document";\nimport x from "next/document/x";\nconst y = require("next/document");\nexport { Head } from "next/document";\n',
    },
    {
        rule: "suspicious/noDocumentImportInPage",
        file: "pages/_document.jsx",
        source: 'import Document from "next/document";\nimport { Html } from "next/document";\nimport x from "next/document/x";\nconst y = require("next/document");\nexport { Head } from "next/document";\n',
    },
    {
        rule: "suspicious/noDocumentImportInPage",
        file: "pages/_document.tsx",
        source: 'import Document from "next/document";\nimport { Html } from "next/document";\nimport x from "next/document/x";\nconst y = require("next/document");\nexport { Head } from "next/document";\n',
    },
    {
        rule: "suspicious/noDocumentImportInPage",
        file: "pages/_document/index.jsx",
        source: 'import Document from "next/document";\nimport { Html } from "next/document";\nimport x from "next/document/x";\nconst y = require("next/document");\nexport { Head } from "next/document";\n',
    },
    {
        rule: "suspicious/noDocumentImportInPage",
        file: "src/pages/_document.js",
        source: 'import Document from "next/document";\nimport { Html } from "next/document";\nimport x from "next/document/x";\nconst y = require("next/document");\nexport { Head } from "next/document";\n',
    },
    {
        rule: "suspicious/noDocumentImportInPage",
        file: "pages/_document.page.jsx",
        source: 'import Document from "next/document";\nimport { Html } from "next/document";\nimport x from "next/document/x";\nconst y = require("next/document");\nexport { Head } from "next/document";\n',
    },
    {
        rule: "suspicious/noDocumentImportInPage",
        file: "app/page.jsx",
        source: 'import Document from "next/document";\nimport { Html } from "next/document";\nimport x from "next/document/x";\nconst y = require("next/document");\nexport { Head } from "next/document";\n',
    },
    {
        rule: "suspicious/noDoubleEquals",
        file: "a.js",
        source: "foo == bar\n",
    },
    {
        rule: "suspicious/noDoubleEquals",
        file: "a.js",
        source: "foo == null\n",
    },
    {
        rule: "suspicious/noDoubleEquals",
        file: "a.js",
        source: "foo != null\n",
    },
    {
        rule: "suspicious/noDoubleEquals",
        file: "a.js",
        source: "null == foo\n",
    },
    {
        rule: "suspicious/noDoubleEquals",
        file: "a.js",
        source: "null != foo\n",
    },
    {
        rule: "suspicious/noDoubleEquals",
        file: "a.json",
        source: '{\n    "//":"...",\n    "options": {\n        "ignoreNull": true\n    }\n}\n',
    },
    {
        rule: "suspicious/noDrizzleDeleteWithoutWhere",
        file: "a.js",
        options: { drizzleObjectName: ["db"] },
        source: "await db.delete(users);\n",
    },
    {
        rule: "suspicious/noDrizzleDeleteWithoutWhere",
        file: "a.js",
        options: { drizzleObjectName: ["db"] },
        source: "await db.delete(users).where(eq(users.id, 1));\n",
    },
    {
        rule: "suspicious/noDrizzleDeleteWithoutWhere",
        file: "a.js",
        source: 'db.delete(users);\nawait db.delete(users);\ndb.delete(users).where(x);\ndb.delete(users).returning();\ndb.delete(users).returning().where(x);\ndb.delete(users).where;\nfoo.delete(users);\ndb.foo.delete(users);\nthis.db.delete(users);\ndb.delete();\ndb.delete(users).then(f);\ndb.update(users).set({});\ndb.update(users);\ndb.update(users).set({}).where(x);\ndb.update(users).set({}).returning();\ndb["delete"](users);\n',
    },
    {
        rule: "suspicious/noDrizzleDeleteWithoutWhere",
        file: "a.js",
        options: { drizzleObjectName: ["db", "this.db"] },
        source: 'db.delete(users);\nawait db.delete(users);\ndb.delete(users).where(x);\ndb.delete(users).returning();\ndb.delete(users).returning().where(x);\ndb.delete(users).where;\nfoo.delete(users);\ndb.foo.delete(users);\nthis.db.delete(users);\ndb.delete();\ndb.delete(users).then(f);\ndb.update(users).set({});\ndb.update(users);\ndb.update(users).set({}).where(x);\ndb.update(users).set({}).returning();\ndb["delete"](users);\n',
    },
    {
        rule: "suspicious/noDrizzleUpdateWithoutWhere",
        file: "a.js",
        options: { drizzleObjectName: ["db"] },
        source: 'await db.update(users).set({ name: "John" });\n',
    },
    {
        rule: "suspicious/noDrizzleUpdateWithoutWhere",
        file: "a.js",
        options: { drizzleObjectName: ["db"] },
        source: 'await db.update(users).set({ name: "John" }).where(eq(users.id, 1));\n',
    },
    {
        rule: "suspicious/noDrizzleUpdateWithoutWhere",
        file: "a.js",
        options: { drizzleObjectName: ["db"] },
        source: 'db.delete(users);\nawait db.delete(users);\ndb.delete(users).where(x);\ndb.delete(users).returning();\ndb.delete(users).returning().where(x);\ndb.delete(users).where;\nfoo.delete(users);\ndb.foo.delete(users);\nthis.db.delete(users);\ndb.delete();\ndb.delete(users).then(f);\ndb.update(users).set({});\ndb.update(users);\ndb.update(users).set({}).where(x);\ndb.update(users).set({}).returning();\ndb["delete"](users);\n',
    },
    {
        rule: "suspicious/noDuplicateCase",
        file: "a.js",
        source: "switch (a) {\n    case 1:\n        break;\n    case 1:\n        break;\n    default:\n        break;\n}\n",
    },
    {
        rule: "suspicious/noDuplicateCase",
        file: "a.js",
        source: "switch (a) {\n    case one:\n        break;\n    case one:\n        break;\n    default:\n        break;\n}\n",
    },
    {
        rule: "suspicious/noDuplicateCase",
        file: "a.js",
        source: 'switch (a) {\n    case "1":\n        break;\n    case "1":\n        break;\n    default:\n        break;\n}\n',
    },
    {
        rule: "suspicious/noDuplicateCase",
        file: "a.js",
        source: "switch (a) {\n    case 1:\n        break;\n    case 2:\n        break;\n    default:\n        break;\n}\n",
    },
    {
        rule: "suspicious/noDuplicateCase",
        file: "a.js",
        source: "switch (a) {\n    case one:\n        break;\n    case two:\n        break;\n    default:\n        break;\n}\n",
    },
    {
        rule: "suspicious/noDuplicateCase",
        file: "a.js",
        source: 'switch (a) {\n    case "1":\n        break;\n    case "2":\n        break;\n    default:\n        break;\n}\n',
    },
    {
        rule: "suspicious/noDuplicateClassMembers",
        file: "a.js",
        source: "class Foo {\n  bar() { }\n  bar() { }\n}\n",
    },
    {
        rule: "suspicious/noDuplicateClassMembers",
        file: "a.js",
        source: "class Foo {\n  bar() { }\n  get bar() { }\n}\n",
    },
    {
        rule: "suspicious/noDuplicateClassMembers",
        file: "a.js",
        source: "class Foo {\n  bar;\n  bar() { }\n}\n",
    },
    {
        rule: "suspicious/noDuplicateClassMembers",
        file: "a.js",
        source: "class Foo {\n  static bar() { }\n  static bar() { }\n}\n",
    },
    {
        rule: "suspicious/noDuplicateClassMembers",
        file: "a.js",
        source: "class Foo {\n  bar() { }\n  qux() { }\n}\n",
    },
    {
        rule: "suspicious/noDuplicateClassMembers",
        file: "a.js",
        source: "class Foo {\n  set bar(value) { }\n  get bar() { }\n}\n",
    },
    {
        rule: "suspicious/noDuplicateClassMembers",
        file: "a.js",
        source: "class Foo {\n  bar;\n  qux;\n}\n",
    },
    {
        rule: "suspicious/noDuplicateClassMembers",
        file: "a.js",
        source: "class Foo {\n  bar;\n  qux() { }\n}\n",
    },
    {
        rule: "suspicious/noDuplicateClassMembers",
        file: "a.js",
        source: "class Foo {\n  static bar() { }\n  bar() { }\n}\n",
    },
    {
        rule: "suspicious/noDuplicateElseIf",
        file: "a.js",
        source: "if (a) {\n    foo();\n} else if (b) {\n    bar();\n} else if (b) {\n    baz();\n}\n",
    },
    {
        rule: "suspicious/noDuplicateElseIf",
        file: "a.js",
        source: "if (a) {\n    foo();\n} else if (b) {\n    bar();\n} else if (c) {\n    baz();\n}\n",
    },
    {
        rule: "suspicious/noDuplicateEnumValues",
        file: "a.ts",
        source: "enum E {\n  A = 0,\n  B = 0,\n}\n",
    },
    {
        rule: "suspicious/noDuplicateEnumValues",
        file: "a.ts",
        source: "enum E {\n  A = \"A\",\n  B = 'A',\n  C = `A`,\n}\n",
    },
    {
        rule: "suspicious/noDuplicateEnumValues",
        file: "a.ts",
        source: "enum E {\n  A = 0,\n  B = 1,\n}\n",
    },
    {
        rule: "suspicious/noDuplicateEnumValues",
        file: "a.ts",
        source: "enum E {\n  A = \"A\",\n  B = 'B',\n  C = `C`,\n}\n",
    },
    {
        rule: "suspicious/noDuplicateEnumValues",
        file: "a.ts",
        source: "enum E { A = 1, B = 1, C = 1, D = 2, F = 2 }\nenum E2 { A = 1, B = 1.0, C = -1, D = -1, F = `x`, G = `x` }\n",
    },
    {
        rule: "suspicious/noDuplicateJsxProps",
        file: "a.jsx",
        source: '<Hello name="John" name="John" />\n',
    },
    {
        rule: "suspicious/noDuplicateJsxProps",
        file: "a.jsx",
        source: '<label xml:lang="en-US" xml:lang="en-US"></label>\n',
    },
    {
        rule: "suspicious/noDuplicateJsxProps",
        file: "a.jsx",
        source: '<Hello firstname="John" lastname="Doe" />\n',
    },
    {
        rule: "suspicious/noDuplicateJsxProps",
        file: "a.jsx",
        source: '<label xml:lang="en-US" lang="en-US"></label>\n',
    },
    {
        rule: "suspicious/noDuplicateObjectKeys",
        file: "a.js",
        source: "const obj = {\n\t\ta: 1,\n\t\ta: 2,\n}\n",
    },
    {
        rule: "suspicious/noDuplicateObjectKeys",
        file: "a.js",
        source: "const obj = {\n\t\tset a(v) {},\n\t\ta: 2,\n}\n",
    },
    {
        rule: "suspicious/noDuplicateObjectKeys",
        file: "a.js",
        source: "const obj = {\n\t\ta: 1,\n\t\tb: 2,\n}\n",
    },
    {
        rule: "suspicious/noDuplicateObjectKeys",
        file: "a.js",
        source: "const obj = {\n\t\tget a() { return 1; },\n\t\tset a(v) {},\n}\n",
    },
    {
        rule: "suspicious/noDuplicateParameters",
        file: "a.js",
        source: "var f = function(a, b, b) {}\n",
    },
    {
        rule: "suspicious/noDuplicateParameters",
        file: "a.js",
        source: "function b(a, b, b) {}\n",
    },
    {
        rule: "suspicious/noDuplicateParameters",
        file: "a.js",
        source: "function i(i, b, c) {}\nvar j = function (j, b, c) {};\nfunction k({ k, b }, { c, d }) {}\nfunction l([, l]) {}\nfunction foo([[a, b], [c, d]]) {}\n",
    },
    {
        rule: "suspicious/noDuplicateTestHooks",
        file: "a.js",
        source: "describe('foo', () => {\n  beforeEach(() => {\n    // some setup\n  });\n  beforeEach(() => {\n    // some setup\n  });\n  test('foo_test', () => {\n   // some test\n  });\n});\n",
    },
    {
        rule: "suspicious/noDuplicateTestHooks",
        file: "a.js",
        source: "describe('foo', () => {\n  beforeEach(() => {\n    // some setup\n  });\n  test('foo_test', () => {\n    afterAll(() => {\n      // some teardown\n    });\n   afterAll(() => {\n     // some teardown\n   });\n  });\n});\n",
    },
    {
        rule: "suspicious/noDuplicateTestHooks",
        file: "a.js",
        source: "describe('foo', () => {\n  beforeEach(() => {\n    // some setup\n  });\n  test('foo_test', () => {\n    // some test\n  });\n});\n",
    },
    {
        rule: "suspicious/noDuplicateTestHooks",
        file: "a.js",
        source: 'beforeEach(() => {});\nbeforeEach(() => {});\ndescribe("a", () => {\n  beforeEach(() => {});\n  describe("b", () => {\n    beforeEach(() => {});\n  });\n  beforeEach(() => {});\n});\ndescribe("c", () => {\n  beforeEach(() => {});\n});\n',
    },
    {
        rule: "suspicious/noDuplicateTestHooks",
        file: "a.js",
        source: 'describe("a", () => {\n  beforeEach(f);\n  beforeEach(f);\n  beforeEach.skip(() => {});\n  x.beforeEach(() => {});\n  if (x) { beforeEach(() => {}); }\n});\ndescribe.each([])("e", () => { afterEach(() => {}); afterEach(() => {}); });\nfoo("x", () => { afterEach(() => {}); afterEach(() => {}); });\ntest.describe("z", () => { afterEach(() => {}); afterEach(() => {}); });\n',
    },
    {
        rule: "suspicious/noDuplicateTestHooks",
        file: "a.js",
        source: 'describe("b", () => {\n  test("t", () => { beforeAll(() => {}); });\n  beforeAll(() => {});\n});\nfoo("c", () => { describe("d", () => { afterEach(() => {}); afterEach(() => {}); }); });\n',
    },
    {
        rule: "suspicious/noEmptyInterface",
        file: "a.ts",
        source: "interface A {}\n",
    },
    {
        rule: "suspicious/noEmptyInterface",
        file: "a.ts",
        source: 'interface A {\n  prop: string;\n}\n\n// Allow empty interfaces that extend a type.\ninterface B extends A {}\n\n// Allow empty interfaces in ambient modules\ndeclare module "mod" {\n  interface C {}\n}\n',
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.md",
        source: "",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.md",
        source: "\n\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.md",
        source: "<!-- Only comments -->\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.md",
        options: { allowComments: true },
        source: "<!-- Only comments -->\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.md",
        options: { allowComments: true },
        source: "",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.md",
        source: "\n<!-- a -->\n\n<!-- b -->\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.md",
        source: "# Title\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.md",
        source: "<!-- a --> text\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.md",
        source: "<div></div>\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.js",
        source: "",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.js",
        source: "\n\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.js",
        source: "// comment\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.js",
        options: { allowComments: true },
        source: "// comment\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.ts",
        source: ";\n{}\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.js",
        source: "'use strict';\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.js",
        source: "{ a; }\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.cjs",
        source: "",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.js",
        source: "import a from 'a';\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.js",
        source: "/* a */ ;\n",
    },
    {
        rule: "suspicious/noExplicitAny",
        file: "a.ts",
        source: "let variable: any = 1;\n",
    },
    {
        rule: "suspicious/noExplicitAny",
        file: "a.ts",
        source: "class SomeClass {\n   message: Array<Array<any>>;\n}\n",
    },
    {
        rule: "suspicious/noExplicitAny",
        file: "a.ts",
        source: "function fn(param: Array<any>): void {}\n",
    },
    {
        rule: "suspicious/noExplicitAny",
        file: "a.ts",
        source: "let variable: number = 1;\nlet variable2 = 1;\n",
    },
    {
        rule: "suspicious/noExplicitAny",
        file: "a.ts",
        source: "class SomeClass<T extends any> {\n   message: Array<Array<unknown>>;\n}\n",
    },
    {
        rule: "suspicious/noExplicitAny",
        file: "a.ts",
        source: "function fn(param: Array<Array<unknown>>): Array<unknown> {}\n",
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: "export function myHelper() {}\ndescribe('a test', () => {\n    expect(1).toBe(1);\n});\n",
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: "function myHelper() {}\ndescribe('a test', () => {\n    expect(1).toBe(1);\n});\n",
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nexport default 2;\nexport { a as b };\nexport * from "x";\nmodule.exports = {};\nmodule.exports.x = 1;\nmodule.exports.x.y = 1;\nmodule.exports[x] += 1;\nexports.y = 2;\n(module.exports) = 1;\nfoo(module.exports = 1);\ntest("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.ts",
        source: 'export type T = 1;\nexport interface I {}\nexport = 1;\nexport as namespace N;\nexport import A = B.C;\nexport declare const d: number;\nexport {};\nit("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nit("x");\ntest.todo("x");\nit("x", f);\nit("x", () => {}, opts);\nbeforeEach(() => {});\nfunction f() { it("x", () => {}); }\nvoid it("x", () => {});\nfoo("x", () => {});\nit.each("x", () => {});\nit.each``("x", () => {});\nDeno.test.only("x", () => {});\ntest.runIf(x)("x", () => {});\nit.only.only("x", () => {});\ndescribe.failing("x", () => {});\ntest.serial("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nit("x", () => {}, 1000);\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: "export const a = 1;\nit(name, function (done) {});\n",
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nit.each([])("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\ntest.only.each([])("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nit.skip.concurrent.each([])("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\ntest.describe.serial.only("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nDeno.test("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nsuite.todo("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nxit.skip("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nit?.("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\nit["only"]("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\ntest.for([])("x", () => {});\n',
    },
    {
        rule: "suspicious/noExportsInTest",
        file: "a.js",
        source: 'export const a = 1;\ntest.step("x", () => {});\n',
    },
    {
        rule: "suspicious/noExtraNonNullAssertion",
        file: "a.ts",
        source: "const bar = foo!!.bar;\n",
    },
    {
        rule: "suspicious/noExtraNonNullAssertion",
        file: "a.ts",
        source: "function fn(bar?: { n: number }) {\n  return bar!?.n;\n}\n",
    },
    {
        rule: "suspicious/noExtraNonNullAssertion",
        file: "a.ts",
        source: "function fn(bar?: { n: number }) {\n  return ((bar!))?.();\n}\n",
    },
    {
        rule: "suspicious/noExtraNonNullAssertion",
        file: "a.ts",
        source: "const bar = foo!.bar;\n\nobj?.string!.trim();\n\nfunction fn(key: string | null) {\n  const obj = {};\n  return obj?.[key!];\n}\n",
    },
    {
        rule: "suspicious/noFallthroughSwitchClause",
        file: "a.js",
        source: "switch (bar) {\n\tcase 0:\n\t\ta();\n\tcase 1:\n\t\tb();\n}\n",
    },
    {
        rule: "suspicious/noFallthroughSwitchClause",
        file: "a.js",
        source: "switch (foo) {\n\tcase 1:\n    case 2:\n\t\tdoSomething();\n\t\tbreak;\n    case 3: {\n        if (cond) {\n            break;\n        } else {\n            break;\n        }\n    }\n\tcase 4:\n\t\tdoSomething();\n}\n",
    },
    {
        rule: "suspicious/noFocusedTests",
        file: "a.js",
        source: 'describe.only("foo", () => {});\n',
    },
    {
        rule: "suspicious/noFocusedTests",
        file: "a.js",
        source: 'test.only("foo", () => {});\n',
    },
    {
        rule: "suspicious/noFocusedTests",
        file: "a.js",
        source: 'test.only.each([["a"]])("%s", (a) => {});\n',
    },
    {
        rule: "suspicious/noFocusedTests",
        file: "a.js",
        source: 'test("foo", () => {});\n',
    },
    {
        rule: "suspicious/noFocusedTests",
        file: "a.js",
        source: 'test.each([["a"]])("%s", (a) => {});\n',
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "function foo() { };\nfoo = bar;\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "function foo() {\n    foo = bar;\n }\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "foo = bar;\nfunction foo() { };\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "[foo] = bar;\nfunction foo() { };\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "({ x: foo = 0 } = bar);\nfunction foo() { };\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "function foo() {\n    [foo] = bar;\n }\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "(function () {\n    ({ x: foo = 0 } = bar);\n    function foo() { };\n })();\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "function foo() {\n    var foo = bar;\n }\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "function foo(foo) {\n    foo = bar;\n }\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "function foo() {\n    var foo;\n    foo = bar;\n }\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "var foo = () => {};\nfoo = bar;\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "var foo = function() {};\nfoo = bar;\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "var foo = function() {\n    foo = bar;\n };\n",
    },
    {
        rule: "suspicious/noFunctionAssign",
        file: "a.js",
        source: "import bar from 'bar';\nfunction foo() {\n    var foo = bar;\n}\n",
    },
    {
        rule: "suspicious/noGlobalAssign",
        file: "a.js",
        source: "Object = null;\n",
    },
    {
        rule: "suspicious/noGlobalAssign",
        file: "a.js",
        source: "window = {};\n",
    },
    {
        rule: "suspicious/noGlobalAssign",
        file: "a.js",
        source: "undefined = true;\n",
    },
    {
        rule: "suspicious/noGlobalAssign",
        file: "a.js",
        source: "a = 0;\n",
    },
    {
        rule: "suspicious/noGlobalAssign",
        file: "a.js",
        source: "let window;\nwindow = {};\n",
    },
    {
        rule: "suspicious/noGlobalAssign",
        file: "a.js",
        source: "process = 1; console = 1; document = 1; globalThis = 1; require = 1; NaN = 1; Infinity++; JSON += 1; [Math] = a; ({ a: Date } = b);\n",
    },
    {
        rule: "suspicious/noGlobalIsFinite",
        file: "a.js",
        source: "isFinite(false); // true\n",
    },
    {
        rule: "suspicious/noGlobalIsFinite",
        file: "a.js",
        source: "Number.isFinite(false); // false\n",
    },
    {
        rule: "suspicious/noGlobalIsNan",
        file: "a.js",
        source: "isNaN({}); // true\n",
    },
    {
        rule: "suspicious/noGlobalIsNan",
        file: "a.js",
        source: "Number.isNaN({}); // false\n",
    },
    {
        rule: "suspicious/noHeadImportInDocument",
        file: "a.jsx",
        source: '// pages/_document.js\nimport Document, { Html, Head, Main, NextScript } from "next/document";\n\nclass MyDocument extends Document {\n  static async getInitialProps(ctx) {\n    //...\n  }\n\n  render() {\n    return (\n      <Html>\n        <Head></Head>\n      </Html>\n    );\n  }\n}\n\nexport default MyDocument;\n',
    },
    {
        rule: "suspicious/noHeadImportInDocument",
        file: "a.jsx",
        source: 'import Head from "next/head";\nimport { x } from "next/head";\nimport * as h from "next/head";\n',
    },
    {
        rule: "suspicious/noHeadImportInDocument",
        file: "pages/index.jsx",
        source: 'import Head from "next/head";\nimport { x } from "next/head";\nimport * as h from "next/head";\n',
    },
    {
        rule: "suspicious/noHeadImportInDocument",
        file: "pages/_document.jsx",
        source: 'import Head from "next/head";\nimport { x } from "next/head";\nimport * as h from "next/head";\n',
    },
    {
        rule: "suspicious/noHeadImportInDocument",
        file: "pages/_document.tsx",
        source: 'import Head from "next/head";\nimport { x } from "next/head";\nimport * as h from "next/head";\n',
    },
    {
        rule: "suspicious/noHeadImportInDocument",
        file: "pages/_document/index.jsx",
        source: 'import Head from "next/head";\nimport { x } from "next/head";\nimport * as h from "next/head";\n',
    },
    {
        rule: "suspicious/noHeadImportInDocument",
        file: "src/pages/_document.js",
        source: 'import Head from "next/head";\nimport { x } from "next/head";\nimport * as h from "next/head";\n',
    },
    {
        rule: "suspicious/noHeadImportInDocument",
        file: "pages/_document.page.jsx",
        source: 'import Head from "next/head";\nimport { x } from "next/head";\nimport * as h from "next/head";\n',
    },
    {
        rule: "suspicious/noHeadImportInDocument",
        file: "app/page.jsx",
        source: 'import Head from "next/head";\nimport { x } from "next/head";\nimport * as h from "next/head";\n',
    },
    {
        rule: "suspicious/noIdenticalTestTitle",
        file: "a.js",
        source: "it('should do bar', () => {});\nit('should do bar', () => {});\n",
    },
    {
        rule: "suspicious/noIdenticalTestTitle",
        file: "a.js",
        source: "describe('foo', () => {\n  it('should do bar', () => {});\n  it('should do bar', () => {});\n});\n",
    },
    {
        rule: "suspicious/noIdenticalTestTitle",
        file: "a.js",
        source: "describe('foo', () => {});\ndescribe('foo', () => {});\n",
    },
    {
        rule: "suspicious/noIdenticalTestTitle",
        file: "a.js",
        source: "describe('foo', () => {\n  describe('baz', () => {});\n  describe('baz', () => {});\n});\n",
    },
    {
        rule: "suspicious/noIdenticalTestTitle",
        file: "a.js",
        source: "describe('foo', () => {\n  it('should do foo', () => {});\n  it('should do bar', () => {});\n});\n\ndescribe('bar', () => {});\n",
    },
    {
        rule: "suspicious/noIdenticalTestTitle",
        file: "a.js",
        source: "describe('foo', () => {\n  describe('baz', () => {\n    it('should work', () => {});\n  });\n  describe('bar', () => {\n    it('should work', () => {});\n  });\n});\n",
    },
    {
        rule: "suspicious/noIdenticalTestTitle",
        file: "a.js",
        source: 'test("a", () => {});\nit("a", () => {});\ndescribe("a", () => {});\ntest.skip("b", () => {});\ntest.only("b", () => {});\ntest(`c`, () => {});\ntest("c", () => {});\ntest(`d${x}`, () => {});\ntest(`d${x}`, () => {});\ntest(name, () => {});\ntest(name, () => {});\ntest.each([])("f", () => {});\ntest.each([])("f", () => {});\ntest.todo("g");\ntest.todo("g");\nfdescribe("i", () => {});\nxdescribe("i", () => {});\ntest("q\\u0071", () => {});\ntest("qq", () => {});\n',
    },
    {
        rule: "suspicious/noIdenticalTestTitle",
        file: "a.js",
        source: 'describe("a", () => {\n  if (x) { test("l", () => {}); }\n  test("l", () => {});\n  function f() { test("n", () => {}); }\n  test("n", () => {});\n  test("o", () => { test("p", () => {}); test("p", () => {}); });\n  void test("u", () => {}); void test("u", () => {});\n  test("x", () => {}); describe("x", () => {});\n  suite("w", () => {}); test.describe("w", () => {});\n});\ndescribe.each([])("d", () => { test("z", () => {}); test("z", () => {}); });\ndescribe("b", function () { test("z", () => {}); test("z", () => {}); });\n',
    },
    {
        rule: "suspicious/noIdenticalTestTitle",
        file: "a.js",
        source: 'test(``, () => {});\ntest(``, () => {});\ntest("", () => {});\ntest(\'\', () => {});\ntest("r", () => {});\ntest("r", () => {});\ntest("r", () => {});\ndescribe("r", () => {});\n',
    },
    {
        rule: "suspicious/noImplicitAnyLet",
        file: "a.ts",
        source: "var a;\na = 2;\n",
    },
    {
        rule: "suspicious/noImplicitAnyLet",
        file: "a.ts",
        source: "let b;\nb = 1\n",
    },
    {
        rule: "suspicious/noImplicitAnyLet",
        file: "a.ts",
        source: "var a = 1;\nlet a:number;\nvar b: number\nvar b =10;\n",
    },
    {
        rule: "suspicious/noImportAssign",
        file: "a.js",
        source: 'import x from "y";\nx = 1;\n',
    },
    {
        rule: "suspicious/noImportAssign",
        file: "a.js",
        source: 'import y from "y";\n[y] = 1;\n',
    },
    {
        rule: "suspicious/noImportAssign",
        file: "a.js",
        source: 'import z from "y";\n({ z } = 1);\n',
    },
    {
        rule: "suspicious/noImportAssign",
        file: "a.js",
        source: 'import a from "y";\n[...a] = 1;\n',
    },
    {
        rule: "suspicious/noImportAssign",
        file: "a.js",
        source: 'import b from "y";\n({ ...b } = 1);\n',
    },
    {
        rule: "suspicious/noImportAssign",
        file: "a.js",
        source: 'import c from "y";\nfor (c in y) {};\n',
    },
    {
        rule: "suspicious/noImportAssign",
        file: "a.js",
        source: 'import d from "y";\nd += 1;\n',
    },
    {
        rule: "suspicious/noImportAssign",
        file: "a.js",
        source: 'import * as e from "y";\ne = 1;\n',
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.js",
        source: "let\u000bcount;\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.js",
        source: "let\u2001foo;\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.js",
        source: "const count = 1;\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.js",
        source: "const foo = '\u000b';\n",
    },
    {
        rule: "suspicious/noLabelVar",
        file: "a.js",
        source: 'const x1 = "test";\nx1: expr;\n',
    },
    {
        rule: "suspicious/noLabelVar",
        file: "a.js",
        source: 'const x = "test";\nz: expr;\n',
    },
    {
        rule: "suspicious/noMisleadingCharacterClass",
        file: "a.js",
        source: "/^[A\u0301]$/u;\n",
    },
    {
        rule: "suspicious/noMisleadingCharacterClass",
        file: "a.js",
        source: "/^[\u2747\ufe0f]$/u;\n",
    },
    {
        rule: "suspicious/noMisleadingCharacterClass",
        file: "a.js",
        source: "/^[\ud83d\udc76\ud83c\udffb]$/u;\n",
    },
    {
        rule: "suspicious/noMisleadingCharacterClass",
        file: "a.js",
        source: "/^[\ud83c\uddef\ud83c\uddf5]$/u;\n",
    },
    {
        rule: "suspicious/noMisleadingCharacterClass",
        file: "a.js",
        source: "/^[\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc66]$/u;\n",
    },
    {
        rule: "suspicious/noMisleadingCharacterClass",
        file: "a.js",
        source: "/^[\ud83d\udc4d]$/; // surrogate pair without u flag\n",
    },
    {
        rule: "suspicious/noMisleadingCharacterClass",
        file: "a.js",
        source: "/^[abc]$/;\n/^[\ud83d\udc4d]$/u;\n/^[\\q{\ud83d\udc76\ud83c\udffb}]$/v;\n",
    },
    {
        rule: "suspicious/noMisleadingCharacterClass",
        file: "a.js",
        source: '/[\u00c1]/;\n/[\u00c1]/;\n/[a\u0301]/u;\n/[\\u0041\\u0301]/u;\n/[\\u{41}\\u{301}]/u;\n/[\u2747\ufe0f]/;\n/[\ud83d\udc76\ud83c\udffb]/;\n/[\ud83d\udc76\ud83c\udffb]/u;\n/[\ud83c\uddef\ud83c\uddf5]/u;\n/[\ud83c\uddef\ud83c\uddf5]/;\n/[\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc66]/u;\n/[\ud83d\udc4d]/;\n/[\ud83d\udc4d]/u;\n/[\\uD83D\\uDC4D]/;\n/[\\uD83D\\uDC4D]/u;\n/\u00c1/;\n/[^\u00c1]/;\n/[a\u00c1b]/u;\n/[a-z\u00c1]/u;\n/[\\q{\u00c1}]/v;\n/[\u00c1]/v;\n/[\\u0301]/u;\n/[a\\u200Db]/u;\nnew RegExp("[\u00c1]");\nnew RegExp("[\ud83d\udc4d]");\nRegExp("[\ud83d\udc4d]", "u");\nnew RegExp("[\ud83d\udc4d]", "u");\n/[\u00c1\u00c1]/u;\n/[a\u0301][b\u0301]/u;\n/[\u0301a]/u;\n/[\u200d]/u;\n/[a\ufe0f]/u;\n/[\ud83c\udffb]/u;\n',
    },
    {
        rule: "suspicious/noMisleadingInstantiator",
        file: "a.ts",
        source: "interface I {\n  new (): I;\n  constructor(): void;\n}\n",
    },
    {
        rule: "suspicious/noMisleadingInstantiator",
        file: "a.ts",
        source: "class C {\n  new(): C;\n}\n",
    },
    {
        rule: "suspicious/noMisleadingInstantiator",
        file: "a.ts",
        source: "declare class C {\n  constructor();\n}\n\ninterface I {\n  new (): C;\n}\n",
    },
    {
        rule: "suspicious/noMisleadingInstantiator",
        file: "a.ts",
        source: "interface I1 { new (): I1; constructor(): I1; }\ntype T1 = { constructor(): void; new (): T1 };\nclass C1 { new(): C1 { return this; } }\ninterface I2 { new (): string; }\n",
    },
    {
        rule: "suspicious/noMisrefactoredShorthandAssign",
        file: "a.js",
        source: "a += a + b\n",
    },
    {
        rule: "suspicious/noMisrefactoredShorthandAssign",
        file: "a.js",
        source: "a -= a - b\n",
    },
    {
        rule: "suspicious/noMisrefactoredShorthandAssign",
        file: "a.js",
        source: "a *= a * b\n",
    },
    {
        rule: "suspicious/noMisrefactoredShorthandAssign",
        file: "a.js",
        source: "a += b\n",
    },
    {
        rule: "suspicious/noMisrefactoredShorthandAssign",
        file: "a.js",
        source: "a = a + b\n",
    },
    {
        rule: "suspicious/noMisrefactoredShorthandAssign",
        file: "a.js",
        source: "a = a - b\n",
    },
    {
        rule: "suspicious/noMisrefactoredShorthandAssign",
        file: "a.js",
        source: "a += 1 + a;\na ||= a || b;\na.b += a.b + 1;\na **= a ** 2;\n",
    },
    {
        rule: "suspicious/noNonNullAssertedOptionalChain",
        file: "a.ts",
        source: "obj?.prop!;\n",
    },
    {
        rule: "suspicious/noNonNullAssertedOptionalChain",
        file: "a.ts",
        source: "obj?.method()!.prop;\n",
    },
    {
        rule: "suspicious/noNonNullAssertedOptionalChain",
        file: "a.ts",
        source: "obj?.[key]!.method();\n",
    },
    {
        rule: "suspicious/noNonNullAssertedOptionalChain",
        file: "a.ts",
        source: "obj?.prop;\n",
    },
    {
        rule: "suspicious/noNonNullAssertedOptionalChain",
        file: "a.ts",
        source: "obj!.prop?.method();\n",
    },
    {
        rule: "suspicious/noNonNullAssertedOptionalChain",
        file: "a.ts",
        source: "obj?.prop ?? defaultValue;\n",
    },
    {
        rule: "suspicious/noOctalEscape",
        file: "a.js",
        source: 'const foo = "Copyright \\251";\n',
    },
    {
        rule: "suspicious/noOctalEscape",
        file: "a.js",
        source: 'const foo = "Copyright \\u00A9"; // unicode escape\nconst bar = "Copyright \\xA9"; // hexadecimal escape\n',
    },
    {
        rule: "suspicious/noOctalEscape",
        file: "a.js",
        source: 'const o1 = "\\0";\nconst o2 = "\\00";\nconst o3 = "\\08";\nconst o4 = "\\1";\nconst o5 = "\\377";\n',
    },
    {
        rule: "suspicious/noProto",
        file: "a.js",
        source: "obj.__proto__ = a;\n",
    },
    {
        rule: "suspicious/noProto",
        file: "a.js",
        source: "const b = obj.__proto__;\n",
    },
    {
        rule: "suspicious/noProto",
        file: "a.js",
        source: "const a = Object.getPrototypeOf(obj);\n",
    },
    {
        rule: "suspicious/noProto",
        file: "a.js",
        source: "Object.setPrototypeOf(obj, b);\n",
    },
    {
        rule: "suspicious/noProto",
        file: "a.js",
        source: "// This sets `foo`'s prototype to `null` (similar to `Object.create`), and is\n// well-defined across browsers.\nconst foo = {\n  __proto__: null,\n  a: 1,\n}\n",
    },
    {
        rule: "suspicious/noProto",
        file: "a.js",
        source: 'a.__proto__.b = 1;\na["__proto__"];\n',
    },
    {
        rule: "suspicious/noPrototypeBuiltins",
        file: "a.js",
        source: 'var invalid = foo.hasOwnProperty("bar");\n',
    },
    {
        rule: "suspicious/noPrototypeBuiltins",
        file: "a.js",
        source: "var invalid = foo.isPrototypeOf(bar);\n",
    },
    {
        rule: "suspicious/noPrototypeBuiltins",
        file: "a.js",
        source: 'var invalid = foo.propertyIsEnumerable("bar");\n',
    },
    {
        rule: "suspicious/noPrototypeBuiltins",
        file: "a.js",
        source: 'Object.hasOwnProperty.call(foo, "bar");\n',
    },
    {
        rule: "suspicious/noPrototypeBuiltins",
        file: "a.js",
        source: 'var valid = Object.hasOwn(foo, "bar");\nvar valid = Object.prototype.isPrototypeOf.call(foo, bar);\nvar valid = {}.propertyIsEnumerable.call(foo, "bar");\n',
    },
    {
        rule: "suspicious/noQuickfixBiome",
        file: ".vscode/settings.json",
        source: '{ "editor.codeActionsOnSave": { "quickfix.biome": "explicit", "source.fixAll.biome": "explicit" }, "quickfix.biome": true }\n',
    },
    {
        rule: "suspicious/noQuickfixBiome",
        file: "a.json",
        source: '{ "quickfix.biome": "explicit" }\n',
    },
    {
        rule: "suspicious/noQuickfixBiome",
        file: ".zed/settings.json",
        source: '{ "code_actions_on_format": { "quickfix.biome": true } }\n',
    },
    {
        rule: "suspicious/noReactNativeDeepImports",
        file: "a.js",
        source: 'import View from "react-native/Libraries/Components/View/View";\n',
    },
    {
        rule: "suspicious/noReactNativeDeepImports",
        file: "a.js",
        source: 'const Platform = require("react-native/Libraries/Utilities/Platform");\n',
    },
    {
        rule: "suspicious/noReactNativeDeepImports",
        file: "a.js",
        source: 'const View = require("react-native/Libraries/Components/View/View");\n',
    },
    {
        rule: "suspicious/noReactNativeDeepImports",
        file: "a.js",
        source: 'import("react-native/Libraries/Utilities/Platform");\n',
    },
    {
        rule: "suspicious/noReactNativeDeepImports",
        file: "a.js",
        source: 'import { View } from "react-native";\n',
    },
    {
        rule: "suspicious/noReactNativeDeepImports",
        file: "a.js",
        source: 'const { Platform } = require("react-native");\n',
    },
    {
        rule: "suspicious/noReactSpecificProps",
        file: "a.jsx",
        source: '<Hello className="John" />\n',
    },
    {
        rule: "suspicious/noReactSpecificProps",
        file: "a.jsx",
        source: '<Hello class="Doe" />\n',
    },
    {
        rule: "suspicious/noReactSpecificProps",
        file: "a.jsx",
        source: '<div className="a" />;\n<div htmlFor="a" />;\n<label htmlFor="a" />;\n<div className />;\n<div onChange={f} />;\n<div dangerouslySetInnerHTML={x} />;\n<div tabIndex={1} />;\n<div defaultValue="a" />;\n<div suppressContentEditableWarning />;\n<input defaultChecked />;\n<div class="a" className="b" />;\n<div {...{ className: "a" }} />;\nReact.createElement("div", { className: "a" });\n<div classname="a" />;\n<div acceptCharset="a" />;\n<div httpEquiv="a" />;\n',
    },
    {
        rule: "suspicious/noReactStringRefs",
        file: "a.jsx",
        source: 'function Hello() {\n  return <div ref="hello">Hello</div>;\n}\n',
    },
    {
        rule: "suspicious/noReactStringRefs",
        file: "a.jsx",
        source: "function Hello({ id }) {\n  return <div ref={`hello-${id}`}>Hello</div>;\n}\n",
    },
    {
        rule: "suspicious/noReactStringRefs",
        file: "a.jsx",
        source: "class Hello extends React.Component {\n  componentDidMount() {\n    this.refs.hello.focus();\n  }\n}\n",
    },
    {
        rule: "suspicious/noReactStringRefs",
        file: "a.jsx",
        source: "function Hello() {\n  const helloRef = useRef(null);\n  return <div ref={helloRef}>Hello</div>;\n}\n",
    },
    {
        rule: "suspicious/noReactStringRefs",
        file: "a.jsx",
        source: '<div ref="a" />;\n<div ref={"a"} />;\n<div ref={`a`} />;\n<div ref={`a${b}`} />;\n<Foo ref="a" />;\n<div ref />;\nthis.refs.a;\nthis.refs;\nthis.refs["a"];\nfoo.refs.a;\nconst x = this.refs;\nfunction f() { this.refs.a; }\nclass A { m() { const { a } = this.refs; } }\nReact.createElement("div", { ref: "a" });\n',
    },
    {
        rule: "suspicious/noReactStringRefs",
        file: "a.jsx",
        source: 'class A extends React.Component { m() { this.refs.a; this.refs; const { b } = this.refs; this.refs["c"]; } }\nclass B extends Component { m() { this.refs.a; } }\nclass C extends PureComponent { m() { this.refs.a; } }\nclass D extends React.PureComponent { m() { this.refs.a; } }\nclass E extends Foo { m() { this.refs.a; } }\nclass F { m() { this.refs.a; } }\nclass G extends React.Component { m() { function f() { this.refs.a; } const g = () => this.refs.a; } }\nclass H extends React.Component { refs = 1; static s() { this.refs.a; } }\nconst I = class extends React.Component { m() { this.refs.a; } };\nclass J extends React.Component { m() { this?.refs.a; this.refs?.a; } }\n',
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.js",
        source: "var a = 3;\nvar a = 10;\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.js",
        source: "let a = 3;\nlet a = 10;\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.js",
        source: "function f() {}\nfunction f() {}\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.js",
        source: "class C {\n    static {\n        var c = 3;\n        var c = 10;\n    }\n}\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.ts",
        source: "type Person = { name: string; }\nclass Person { name: string; }\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.js",
        source: "var a = 3;\na = 10;\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.ts",
        source: "class Foo {\n    bar(a: A);\n    bar(a: A, b: B);\n    bar(a: A, b: B) {}\n}\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.ts",
        source: "declare global {\n    const a: number;\n    interface W {}\n}\nexport declare const a: number;\ninterface W {}\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.ts",
        source: "declare global {\n    var b: number;\n}\nconst b = 1;\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.ts",
        source: "const i = 1;\ndeclare global {\n    const i: number;\n}\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.ts",
        source: 'declare module "y" {\n    global {\n        const j: number;\n    }\n    const j: number;\n}\n',
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.ts",
        source: "declare global {\n    const e: number;\n    const e: number;\n}\n",
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.ts",
        source: 'declare module "x" {\n    const c: number;\n}\nexport declare const c: number;\ndeclare namespace N {\n    const d: number;\n}\ndeclare const d: number;\n',
    },
    {
        rule: "suspicious/noRedeclare",
        file: "a.ts",
        source: "export {};\ndeclare global {\n    function f(): void;\n}\nfunction f() {}\nfunction g() {\n    const h = 1;\n}\ndeclare global {\n    const h: number;\n}\n",
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cjs",
        source: '"use strict";\nfunction foo() {\n \t"use strict";\n}\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cjs",
        source: '"use strict";\n"use strict";\n\nfunction foo() {\n\n}\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cjs",
        source: 'function foo() {\n"use strict";\n"use strict";\n}\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cjs",
        source: 'class C1 {\n\ttest() {\n\t\t"use strict";\n\t}\n}\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cjs",
        source: 'const C2 = class {\n\ttest() {\n\t\t"use strict";\n\t}\n};\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cjs",
        source: "function foo() {\n\n}\n",
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cjs",
        source: 'function foo() {\n    "use strict";\n}\nfunction bar() {\n    "use strict";\n}\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cjs",
        source: '\'use strict\';\n"use asm";\n\'use strict\';\nconst f = () => { "use strict"; };\nfunction g() { "use strict"; }\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cjs",
        source: 'function foo() {\n\t"use strict";\n\tfunction bar() { "use strict"; }\n}\nclass A { static { "use strict"; } }\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.js",
        source: '"use strict";\nfunction foo() {\n\t"use strict";\n}\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.mjs",
        source: '"use strict";\n',
    },
    {
        rule: "suspicious/noRedundantUseStrict",
        file: "a.cts",
        source: '"use strict";\n',
    },
    {
        rule: "suspicious/noSelfCompare",
        file: "a.js",
        source: "if (x === x) {}\n",
    },
    {
        rule: "suspicious/noSelfCompare",
        file: "a.js",
        source: "if (a.b.c() !== a.b .c()) {}\n",
    },
    {
        rule: "suspicious/noShadowRestrictedNames",
        file: "a.js",
        source: "function NaN() {}\n",
    },
    {
        rule: "suspicious/noShadowRestrictedNames",
        file: "a.js",
        source: "let Set;\n",
    },
    {
        rule: "suspicious/noShadowRestrictedNames",
        file: "a.js",
        source: "try {\t} catch(Object) {}\n",
    },
    {
        rule: "suspicious/noShadowRestrictedNames",
        file: "a.js",
        source: "function Array() {}\n",
    },
    {
        rule: "suspicious/noShadowRestrictedNames",
        file: "a.js",
        source: "function test(JSON) {console.log(JSON)}\n",
    },
    {
        rule: "suspicious/noSparseArray",
        file: "a.js",
        source: "[1,,2]\n",
    },
    {
        rule: "suspicious/noSparseArray",
        file: "a.js",
        source: "[1, undefined, 2]\n",
    },
    {
        rule: "suspicious/noSuspiciousSemicolonInJsx",
        file: "a.jsx",
        source: "const Component = () => {\n  return (\n    <div>\n      <div />;\n    </div>\n );\n}\n",
    },
    {
        rule: "suspicious/noSuspiciousSemicolonInJsx",
        file: "a.jsx",
        source: "const Component = () => {\n  return (\n    <div>\n      <div />\n      ;\n    </div>\n  );\n}\nconst Component2 = () => {\n  return (\n    <div>\n      <span>;</span>\n    </div>\n  );\n}\n",
    },
    {
        rule: "suspicious/noSuspiciousSemicolonInJsx",
        file: "a.jsx",
        source: "<div><span />;text</div>;\n<div><span></span>;</div>;\n",
    },
    {
        rule: "suspicious/noTemplateCurlyInString",
        file: "a.js",
        source: 'const a = "Hello ${name}!";\n',
    },
    {
        rule: "suspicious/noTemplateCurlyInString",
        file: "a.js",
        source: "const a = 'Hello ${name}!';\n",
    },
    {
        rule: "suspicious/noTemplateCurlyInString",
        file: "a.js",
        source: 'const a = "Time: ${12 * 60 * 60 * 1000}";\n',
    },
    {
        rule: "suspicious/noTemplateCurlyInString",
        file: "a.js",
        source: "const a = `Hello ${name}!`;\nconst a = `Time: ${12 * 60 * 60 * 1000}`;\n\nconst a = templateFunction`Hello ${name}`;\n",
    },
    {
        rule: "suspicious/noTemplateCurlyInString",
        file: "a.js",
        source: 'const t1 = "${";\nconst t2 = "$ {a}";\nconst t3 = "${a} ${b}";\n',
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "export {then};\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "const foo = {\n    then() {}\n};\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "const foo = {\n    get then() {}\n};\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "const foo = {\n   get then() {}\n};\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "foo.then = function () {}\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "class Foo {\n    then() {}\n}\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "class Foo {\n    static then() {}\n}\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "export {then as success};\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "const foo = {\n    success() {}\n};\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "class Foo {\n    success() {}\n}\n",
    },
    {
        rule: "suspicious/noThenProperty",
        file: "a.js",
        source: "const foo = bar.then;\n",
    },
    {
        rule: "suspicious/noTsIgnore",
        file: "a.ts",
        source: "// @ts-ignore\nlet foo;\n",
    },
    {
        rule: "suspicious/noTsIgnore",
        file: "a.ts",
        source: "// @ts-expect-error\nlet foo;\n",
    },
    {
        rule: "suspicious/noUndeclaredEnvVars",
        file: "a.js",
        source: "// NODE_ENV is always allowed\nconst value = process.env.NODE_ENV;\n",
    },
    {
        rule: "suspicious/noUndeclaredEnvVars",
        file: "a.js",
        source: 'process.env.FOO;\nprocess.env["BAR"];\nprocess.env[x];\nimport.meta.env.BAZ;\nBun.env.QUX;\nDeno.env.get("QUUX");\nprocess.env.NODE_ENV; process.env.CI; process.env.NEXT_PUBLIC_X; process.env.VERCEL; process.env.VERCEL_URL; process.env.VITE_A; process.env.HOME; process.env.TZ;\nprocess.env.MY_VAR; process.env.TASK_VAR; process.env.PASS; process.env.GLOBAL_PASS; process.env.WILD_1;\nconst { DESTR } = process.env;\nprocess.env.FOO = 1;\nenv.FOO; window.process.env.FOO; process?.env.FOO; process.env?.OPT;\nprocess.env.lower; process.env.$weird;\n',
    },
    {
        rule: "suspicious/noUndeclaredEnvVars",
        file: "a.js",
        files: {
            "turbo.json":
                '{"globalEnv": ["MY_VAR"], "globalPassThroughEnv": ["GLOBAL_PASS"], "tasks": {"build": {"env": ["TASK_VAR", "WILD_*"], "passThroughEnv": ["PASS"]}}}',
        },
        source: 'process.env.FOO;\nprocess.env["BAR"];\nprocess.env[x];\nimport.meta.env.BAZ;\nBun.env.QUX;\nDeno.env.get("QUUX");\nprocess.env.NODE_ENV; process.env.CI; process.env.NEXT_PUBLIC_X; process.env.VERCEL; process.env.VERCEL_URL; process.env.VITE_A; process.env.HOME; process.env.TZ;\nprocess.env.MY_VAR; process.env.TASK_VAR; process.env.PASS; process.env.GLOBAL_PASS; process.env.WILD_1;\nconst { DESTR } = process.env;\nprocess.env.FOO = 1;\nenv.FOO; window.process.env.FOO; process?.env.FOO; process.env?.OPT;\nprocess.env.lower; process.env.$weird;\n',
    },
    {
        rule: "suspicious/noUndeclaredEnvVars",
        file: "a.js",
        options: { allowedEnvVars: ["FOO", "B.*"] },
        source: 'process.env.FOO;\nprocess.env["BAR"];\nprocess.env[x];\nimport.meta.env.BAZ;\nBun.env.QUX;\nDeno.env.get("QUUX");\nprocess.env.NODE_ENV; process.env.CI; process.env.NEXT_PUBLIC_X; process.env.VERCEL; process.env.VERCEL_URL; process.env.VITE_A; process.env.HOME; process.env.TZ;\nprocess.env.MY_VAR; process.env.TASK_VAR; process.env.PASS; process.env.GLOBAL_PASS; process.env.WILD_1;\nconst { DESTR } = process.env;\nprocess.env.FOO = 1;\nenv.FOO; window.process.env.FOO; process?.env.FOO; process.env?.OPT;\nprocess.env.lower; process.env.$weird;\n',
    },
    {
        rule: "suspicious/noUnsafeDeclarationMerging",
        file: "a.ts",
        source: "interface Foo {\n    f(): void\n}\n\nclass Foo {}\n\nconst foo = new Foo();\nfoo.f(); // Runtime Error: Cannot read properties of undefined.\n",
    },
    {
        rule: "suspicious/noUnsafeDeclarationMerging",
        file: "a.ts",
        source: "interface Foo {}\nclass Bar implements Foo {}\n",
    },
    {
        rule: "suspicious/noUnsafeDeclarationMerging",
        file: "a.ts",
        source: "namespace Baz {}\nnamespace Baz {}\nenum Baz {}\n",
    },
    {
        rule: "suspicious/noUnsafeDeclarationMerging",
        file: "a.ts",
        source: "interface Foo2 {}\ndeclare class Foo2 {}\nclass Foo3 {}\ninterface Foo3 {}\nexport class Foo4 {}\nexport interface Foo4 {}\n",
    },
    {
        rule: "suspicious/noUnsafeNegation",
        file: "a.js",
        source: "!1 in [1,2];\n",
    },
    {
        rule: "suspicious/noUnsafeNegation",
        file: "a.js",
        source: "/**test*/!/** test*/1 instanceof [1,2];\n",
    },
    {
        rule: "suspicious/noUnsafeNegation",
        file: "a.js",
        source: "-1 in [1,2];\n~1 in [1,2];\ntypeof 1 in [1,2];\nvoid 1 in [1,2];\ndelete 1 in [1,2];\n+1 instanceof [1,2];\n",
    },
    {
        rule: "suspicious/noUselessEscapeInString",
        file: "a.js",
        source: 'const s = "\\a";\n',
    },
    {
        rule: "suspicious/noUselessEscapeInString",
        file: "a.js",
        source: 'const o = {\n    "\\a": 0,\n};\n',
    },
    {
        rule: "suspicious/noUselessEscapeInString",
        file: "a.js",
        source: "const s = `${0}\\a`;\n",
    },
    {
        rule: "suspicious/noUselessEscapeInString",
        file: "a.js",
        source: 'const s = "\\n";\n',
    },
    {
        rule: "suspicious/noUselessEscapeInString",
        file: "a.js",
        source: "const s = `\\${0}`;\n",
    },
    {
        rule: "suspicious/noUselessEscapeInString",
        file: "a.js",
        source: "const s = tagged`\\a`;\n",
    },
    {
        rule: "suspicious/noUselessEscapeInString",
        file: "a.jsx",
        source: '<div attr="str\\a"/>;\n',
    },
    {
        rule: "suspicious/noUselessEscapeInString",
        file: "a.js",
        source: 'const s1 = "\\\'";\nconst s4 = `\\\'`;\nconst s7 = `$\\{a}`;\nconst c = `\\$`;\nconst d = `\\${a}`;\nconst i = `\\a${x}\\/`;\nconst j = "\\0 \\n \\x41";\n',
    },
    {
        rule: "suspicious/noUselessRegexBackrefs",
        file: "a.js",
        source: "/(a)|b\\1/;\n",
    },
    {
        rule: "suspicious/noUselessRegexBackrefs",
        file: "a.js",
        source: "/\\1(a)/;\n",
    },
    {
        rule: "suspicious/noUselessRegexBackrefs",
        file: "a.js",
        source: "/(\\1)/;\n",
    },
    {
        rule: "suspicious/noUselessRegexBackrefs",
        file: "a.js",
        source: "/a(?!(b)).\\1/;\n",
    },
    {
        rule: "suspicious/noUselessRegexBackrefs",
        file: "a.js",
        source: "/(?<=(a)\\1)b/;\n",
    },
    {
        rule: "suspicious/noUselessRegexBackrefs",
        file: "a.js",
        source: "/(a)\\1/;\n",
    },
    {
        rule: "suspicious/noUselessRegexBackrefs",
        file: "a.js",
        source: "/(?<foo>a)\\k<foo>/u;\n",
    },
    {
        rule: "suspicious/noUselessRegexBackrefs",
        file: "a.js",
        source: "/a(?!(b|c)\\1)./;\n",
    },
    {
        rule: "suspicious/noUselessRegexBackrefs",
        file: "a.js",
        source: "/(a)|\\1/;\n/(a)|(b)\\2/;\n/((a)|b)\\2/;\n/(?:(a)|b)\\1/;\n/(a)(?:|\\1)/;\n/\\1/;\n/(a)\\2/;\n/(?<n>a)|\\k<n>/u;\n/\\k<n>(?<n>a)/u;\n/(a)(\\1)/;\n/((\\1))/;\n/(?=(a))\\1/;\n/(?!(a))\\1/;\n/(?<!(a))\\1/;\n/(?<=(a))\\1/;\n/(?<=\\1(a))/;\n/(?<=(a)\\1)/;\n/(?<=(?:(a)\\1))/;\n/(?=(a)\\1)/;\n/(a)(?!\\1)/;\n/(?!(a)\\1)/;\n/(?!(a))(?!\\1)/;\n/(a)?\\1/;\n/(a)*\\1/;\n/((?!(a))\\2)/;\n/\\1(a)|b/;\n/(a)[\\1]/;\n/(a)\\10/;\n",
    },
    {
        rule: "suspicious/noWith",
        file: "a.cjs",
        source: "function f() {\n  with (point) {\n    r = Math.sqrt(x * x + y * y); // is r a member of point?\n  }\n}\n",
    },
    {
        rule: "suspicious/useAdjacentOverloadSignatures",
        file: "a.ts",
        source: "type Foo = {\n  foo_type(s: string): void;\n  foo_type(n: number): void;\n  bar_type(): void;\n  foo_type(sn: string | number): void;\n};\n",
    },
    {
        rule: "suspicious/useAdjacentOverloadSignatures",
        file: "a.ts",
        source: "interface Foo {\n  foo_interface(s: string): void;\n  foo_interface(n: number): void;\n  bar_interface(): void;\n  foo_interface(sn: string | number): void;\n}\n",
    },
    {
        rule: "suspicious/useAdjacentOverloadSignatures",
        file: "a.ts",
        source: "class A {\n  fooA(s: string): void;\n  fooA(n: number): void;\n  barA(): void {};\n  fooA(sn: string | number): void {};\n}\n",
    },
    {
        rule: "suspicious/useAdjacentOverloadSignatures",
        file: "a.ts",
        source: "declare namespace Foo {\n  export function foo_declare(s: string): void;\n  export function foo_declare(n: number): void;\n  export function foo_declare(sn: string | number): void;\n  export function bar_declare(): void;\n}\n",
    },
    {
        rule: "suspicious/useAdjacentOverloadSignatures",
        file: "a.ts",
        source: "type Foo = {\n  foo_type(s: string): void;\n  foo_type(n: number): void;\n  foo_type(sn: string | number): void;\n  bar_type(): void;\n};\n",
    },
    {
        rule: "suspicious/useAdjacentOverloadSignatures",
        file: "a.ts",
        source: "interface Foo {\n  foo_interface(s: string): void;\n  foo_interface(n: number): void;\n  foo_interface(sn: string | number): void;\n  bar_interface(): void;\n}\n",
    },
    {
        rule: "suspicious/useAdjacentOverloadSignatures",
        file: "a.ts",
        source: "class A {\n  fooA(s: string): void;\n  fooA(n: number): void;\n  fooA(sn: string | number): void {}\n  barA(): void {}\n}\n",
    },
    {
        rule: "suspicious/useAdjacentOverloadSignatures",
        file: "a.ts",
        source: "class D { a(): void; b(): void; a(x: number): void {} static a(): void {} }\n",
    },
    {
        rule: "suspicious/useBiomeIgnoreFolder",
        file: "sub/biome.json",
        source: '{ "root": false, "files": { "includes": ["**", "!dist/**", "!**/dist/**", "!dist", "!**/dist", "!dist/*", "!dist/**/*", "!**/*.js", "!dist/**/x", "src/**", "!!dist/**"] } }\n',
    },
    {
        rule: "suspicious/useBiomeIgnoreFolder",
        file: "sub/biome.json",
        source: '{ "root": false, "linter": { "includes": ["**", "!dist/**"] } }\n',
    },
    {
        rule: "suspicious/useBiomeIgnoreFolder",
        file: "sub/biome.json",
        source: '{ "root": false, "overrides": [{ "includes": ["**", "!dist/**"] }] }\n',
    },
    {
        rule: "suspicious/useDefaultSwitchClauseLast",
        file: "a.js",
        source: "switch (foo) {\n    default:\n        break;\n    case 0:\n        break;\n}\n",
    },
    {
        rule: "suspicious/useDefaultSwitchClauseLast",
        file: "a.js",
        source: "switch (foo) {\n    default:\n        f();\n    case 0:\n        break;\n}\n",
    },
    {
        rule: "suspicious/useDefaultSwitchClauseLast",
        file: "a.js",
        source: "switch (foo) {\n    case 0:\n        break;\n    default:\n    case 1:\n        break;\n}\n",
    },
    {
        rule: "suspicious/useDefaultSwitchClauseLast",
        file: "a.js",
        source: "switch (foo) {\n    case 0:\n        break;\n    case 1:\n    default:\n        break;\n}\n",
    },
    {
        rule: "suspicious/useDefaultSwitchClauseLast",
        file: "a.js",
        source: "switch (foo) {\n    case 0:\n        break;\n}\n",
    },
    {
        rule: "suspicious/useGetterReturn",
        file: "a.js",
        source: "class Person {\n    get firstName() {}\n}\n",
    },
    {
        rule: "suspicious/useGetterReturn",
        file: "a.js",
        source: "const obj = {\n    get firstName() {\n        return;\n    }\n}\n",
    },
    {
        rule: "suspicious/useGetterReturn",
        file: "a.js",
        source: "class Option {\n    get value() {\n        if (this.hasValue) {\n            log();\n        } else {\n            return null;\n        }\n    }\n}\n",
    },
    {
        rule: "suspicious/useGetterReturn",
        file: "a.js",
        source: 'class Person {\n    get firstName() {\n        return this.fullname.split(" ")[0];\n    }\n}\n',
    },
    {
        rule: "suspicious/useGetterReturn",
        file: "a.js",
        source: 'const obj = {\n    get firstName() {\n        return this.fullname.split(" ")[0];\n    }\n}\n',
    },
    {
        rule: "suspicious/useGoogleFontDisplay",
        file: "a.jsx",
        source: '<link href="https://fonts.googleapis.com/css2?family=Krona+One" />\n',
    },
    {
        rule: "suspicious/useGoogleFontDisplay",
        file: "a.jsx",
        source: '<link href="https://fonts.googleapis.com/css2?family=Krona+One&display=auto" />\n',
    },
    {
        rule: "suspicious/useGoogleFontDisplay",
        file: "a.jsx",
        source: '<link href="https://fonts.googleapis.com/css2?family=Krona+One&display=block" />\n',
    },
    {
        rule: "suspicious/useGoogleFontDisplay",
        file: "a.jsx",
        source: '<link href="https://fonts.googleapis.com/css2?family=Krona+One&display=fallback" />\n',
    },
    {
        rule: "suspicious/useGoogleFontDisplay",
        file: "a.jsx",
        source: '<link href="https://fonts.googleapis.com/css2?family=Krona+One&display=optional" rel="stylesheet" />\n',
    },
    {
        rule: "suspicious/useGoogleFontDisplay",
        file: "a.jsx",
        source: '<link href="https://fonts.googleapis.com/css2?display=unknown" rel="stylesheet" />\n',
    },
    {
        rule: "suspicious/useGoogleFontDisplay",
        file: "a.jsx",
        source: '<link rel="stylesheet" />\n',
    },
    {
        rule: "suspicious/useGoogleFontDisplay",
        file: "a.jsx",
        source: '<link href="https://fonts.googleapis.com/css?family=A" />;\n<link href="https://fonts.googleapis.com/css2?family=A&display=swap" />;\n<link href="https://fonts.googleapis.com/icon?family=A" />;\n<link href="https://fonts.googleapis.com/css2?display=block" />;\n<link href={"https://fonts.googleapis.com/css2?family=A"} />;\n<link href="https://fonts.googleapis.com/css2?family=A&DISPLAY=block" />;\n<link href="https://fonts.googleapis.com/css2?family=A&display=Block" />;\n<link href="https://fonts.googleapis.com/css2?family=A&display=" />;\n<link href="https://fonts.googleapis.com/" />;\n<link href="https://fonts.googleapis.com/css2" />;\n<Link href="https://fonts.googleapis.com/css2?family=A" />;\n<link href="http://fonts.googleapis.com/css2?family=A" />;\n<link href="https://fonts.googleapis.com/css2?family=A#display=swap" />;\n',
    },
    {
        rule: "suspicious/useIsArray",
        file: "a.js",
        source: "const xs = [];\nif (xs instanceof Array) {}\n",
    },
    {
        rule: "suspicious/useIsArray",
        file: "a.js",
        source: "const xs = [];\nif (Array.isArray(xs)) {}\n",
    },
    {
        rule: "suspicious/useIterableCallbackReturn",
        file: "a.js",
        source: "[].map(() => {\n    // Missing return value\n});\n",
    },
    {
        rule: "suspicious/useIterableCallbackReturn",
        file: "a.js",
        source: "[].forEach(() => {\n    // No return value, which is correct\n});\n",
    },
    {
        rule: "suspicious/useIterableCallbackReturn",
        file: "a.js",
        source: "[].filter(() => {\n    // Missing required return value\n});\n",
    },
    {
        rule: "suspicious/useIterableCallbackReturn",
        file: "a.js",
        source: "[].map(() => {\n    return 1; // Correctly returns a value\n});\n",
    },
    {
        rule: "suspicious/useIterableCallbackReturn",
        file: "a.js",
        source: "[].forEach(() => void null); // Void return value, which doesn't trigger the rule\n",
    },
    {
        rule: "suspicious/useIterableCallbackReturn",
        file: "a.js",
        options: { checkForEach: false },
        source: "[1, 2, 3].forEach((el) => {\n    return el * 2;\n});\n",
    },
    {
        rule: "suspicious/useIterableCallbackReturn",
        file: "a.js",
        options: { allowImplicit: true },
        source: ";[1, 2, 3].map((it) => {\n    if (it % 2 === 0) {\n        return it;\n    }\n    if (it > 2) {\n        return it ** 2;\n    }\n    return;\n}).filter(Boolean);\n",
    },
    {
        rule: "suspicious/useIterableCallbackReturn",
        file: "a.js",
        source: "[1].forEach((el) => el * 2);\n[1].forEach((el) => { if (a) return; });\n[1].map((el) => { if (a) return 1; });\n[1].map(function (el) { throw new Error(); });\nArray.from(a, (x) => { x; });\n[1].map(async () => {});\nx.map((el) => { switch (el) { case 1: return 1; default: return 2; } });\n",
    },
    {
        rule: "suspicious/useNamespaceKeyword",
        file: "a.ts",
        source: "module Example {}\n",
    },
    {
        rule: "suspicious/useNamespaceKeyword",
        file: "a.ts",
        source: "namespace Example {}\n",
    },
    {
        rule: "suspicious/useNamespaceKeyword",
        file: "a.ts",
        source: 'declare module "foo" {}\n',
    },
    {
        rule: "a11y/noAccessKey",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<input type="submit" accesskey="s" value="Submit" />\n<a href="https://webaim.org/" accesskey="w">WebAIM.org</a>\n<button accesskey="n">Next</button>\n',
    },
    {
        rule: "a11y/noAccessKey",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<input type="submit" value="Submit" />\n<a href="https://webaim.org/">WebAIM.org</a>\n<button>Next</button>\n',
    },
    {
        rule: "a11y/noAmbiguousAnchorText",
        file: "a.html",
        source: '/* should generate diagnostics */\n\n<a>here</a>\n\n<a>HERE</a>\n\n<a>click here</a>\n\n<a>learn more</a>\n\n<a>learn      more</a>\n\n<a>learn more.</a>\n\n<a>learn more?</a>\n\n<a>learn more,</a>\n\n<a>learn more!</a>\n\n<a>learn more;</a>\n\n<a>learn more:</a>\n\n<a>link</a>\n\n<a>a link</a>\n\n<a aria-label="click here">something</a>\n\n<a> a link </a>\n\n<a>a<i></i> link</a>\n\n<a><i></i>a link</a>\n\n<a><span>click</span> here</a>\n\n<a><span> click </span> here</a>\n\n<a><span aria-hidden>more text</span>learn more</a>\n\n<a><span aria-hidden="true">more text</span>learn more</a>\n\n<a><img alt="click here" /></a>\n\n<a alt="tutorial on using eslint-plugin-jsx-a11y">click here</a>\n\n<a><span alt="tutorial on using eslint-plugin-jsx-a11y">click here</span></a>\n',
    },
    {
        rule: "a11y/noAmbiguousAnchorText",
        file: "a.html",
        source: '/* should not generate diagnostics */\n<a>documentation</a>\n\n<a aria-label="tutorial on using eslint-plugin-jsx-a11y">click here</a>\n\n<a><span aria-label="tutorial on using eslint-plugin-jsx-a11y">click here</span></a>\n\n<a><img alt="documentation" /></a>\n',
    },
    {
        rule: "a11y/noAmbiguousAnchorText",
        file: "a.html",
        options: { words: ["a disallowed word"] },
        source: "/* should generate diagnostics */\n<a>a disallowed word</a>\n",
    },
    {
        rule: "a11y/noAmbiguousAnchorText",
        file: "a.html",
        options: { words: ["disabling the defaults"] },
        source: "/* should not generate diagnostics */\n<a>click here</a>\n",
    },
    {
        rule: "a11y/noAriaHiddenOnFocusable",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<button aria-hidden="true">Click me</button>\n<a href="/" aria-hidden="true">link</a>\n<input aria-hidden="true" />\n<div tabindex="0" aria-hidden="true"></div>\n<select aria-hidden="true"><option>opt</option></select>\n<textarea aria-hidden="true">text</textarea>\n<div contenteditable="true" aria-hidden="true">editable</div>\n<div contenteditable aria-hidden="true">editable bare attr</div>\n<div contenteditable="" aria-hidden="true">editable empty string</div>\n<p tabindex="0" aria-hidden="true">text</p>\n<BUTTON aria-hidden="true">uppercase</BUTTON>\n<INPUT aria-hidden="true" />\n<area href="/" aria-hidden="true" />\n<details aria-hidden="true">details</details>\n<summary aria-hidden="true">summary</summary>\n',
    },
    {
        rule: "a11y/noAriaHiddenOnFocusable",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<div aria-hidden="true"></div>\n<span aria-hidden="true"></span>\n<p aria-hidden="true">decorative text</p>\n<button aria-hidden="true" tabindex="-1"></button>\n<a href="/" aria-hidden="false">link</a>\n<input type="text" />\n<button>Click me</button>\n<a href="/">link</a>\n<a aria-hidden="true">no href, not focusable</a>\n<div tabindex="-1" aria-hidden="true"></div>\n<input type="hidden" aria-hidden="true" />\n<div contenteditable="false" aria-hidden="true">not editable</div>\n<BUTTON aria-hidden="true" tabindex="-1"></BUTTON>\n<MyButton aria-hidden="true">click</MyButton>\n<div aria-hidden="false" tabindex="0"></div>\n<area aria-hidden="true" />\n',
    },
    {
        rule: "a11y/noAriaUnsupportedElements",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<meta charset="UTF-8" aria-hidden="false" />\n<meta charset="UTF-8" role="meta" />\n<html aria-required="true"></html>\n<script aria-label="script"></script>\n<script role="script"></script>\n<style aria-labelledby="id"></style>\n<style role="style"></style>\n<meta charset="UTF-8" role="meta" aria-hidden="true" />\n<meta charset="UTF-8" aria-foo="bar" aria-hidden="true" />\n<META charset="UTF-8" role="meta" />\n<STYLE ROLE="style"></STYLE>\n<SCRIPT ARIA-LABEL="script"></SCRIPT>\n',
    },
    {
        rule: "a11y/noAriaUnsupportedElements",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<meta charset="UTF-8" />\n<html></html>\n<script></script>\n<style></style>\n<div role="button"></div>\n<input aria-label="name" />\n<meta charset="UTF-8" aria-foo="bar" />\n',
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<input autofocus />\n<input autofocus="true" />\n<textarea autofocus>content</textarea>\n<button autofocus>Submit</button>\n<select autofocus><option>a</option></select>\n\n<!-- autofocus on dialog/popover container itself is invalid -->\n<dialog autofocus>content</dialog>\n<div popover autofocus>content</div>\n',
    },
    {
        rule: "a11y/noAutofocus",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<input />\n<textarea>content</textarea>\n<button>Submit</button>\n\n<!-- autofocus inside dialog is valid -->\n<dialog><input autofocus /></dialog>\n<dialog><textarea autofocus>content</textarea></dialog>\n\n<!-- autofocus inside element with popover is valid -->\n<div popover><input autofocus /></div>\n<div popover="auto"><button autofocus>Submit</button></div>\n\n<!-- nested cases -->\n<dialog>\n    <div>\n        <input autofocus />\n    </div>\n</dialog>\n<div popover>\n    <div>\n        <input autofocus />\n    </div>\n</div>\n',
    },
    {
        rule: "a11y/noDistractingElements",
        file: "a.html",
        source: "<!-- should generate diagnostics -->\n<marquee />\n<blink />\n<blink></blink>\n",
    },
    {
        rule: "a11y/noDistractingElements",
        file: "a.html",
        source: "<!-- should not generate diagnostics -->\n<div />\n",
    },
    {
        rule: "a11y/noHeaderScope",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<div scope="col"></div>\n<div scope></div>\n<td scope="col"></td>\n<span scope="row"></span>\n<p scope></p>\n',
    },
    {
        rule: "a11y/noHeaderScope",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<th scope="col"></th>\n<th scope="row"></th>\n<th scope></th>\n<div></div>\n<td></td>\n',
    },
    {
        rule: "a11y/noInteractiveElementToNoninteractiveRole",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<a href="http://x.y.z" role="img"></a>\n<a href="http://x.y.z" tabindex="0" role="img"></a>\n\n<input role="img" />\n<Input role="img" />\n<INPUT role="img" />\n<input type="img" role="img" />\n<input type="checkbox" role="img" />\n<input type="color" role="img" />\n<input type="date" role="img" />\n<input type="datetime" role="img" />\n<input type="datetime-local" role="img" />\n<input type="email" role="img" />\n<input type="file" role="img" />\n<input type="image" role="img" />\n<input type="month" role="img" />\n<input type="number" role="img" />\n<input type="password" role="img" />\n<input type="radio" role="img" />\n<input type="range" role="img" />\n<input type="reset" role="img" />\n<input type="search" role="img" />\n<input type="submit" role="img" />\n<input type="tel" role="img" />\n<input type="text" role="img" />\n<input type="time" role="img" />\n<input type="url" role="img" />\n<input type="week" role="img" />\n\n<menuitem role="img">\n</menuitem>\n<option class="foo" role="img"></option>\n<select class="foo" role="img"></select>\n<textarea class="foo" role="img"></textarea>\n<tr role="img"></tr>\n\n<a href="http://x.y.z" role="listitem"></a>\n<a href="http://x.y.z" tabindex="0" role="listitem"></a>\n\n<input role="listitem" />\n<input type="listitem" role="listitem" />\n<input type="checkbox" role="listitem" />\n<input type="color" role="listitem" />\n<input type="date" role="listitem" />\n<input type="datetime" role="listitem" />\n<input type="datetime-local" role="listitem" />\n<input type="email" role="listitem" />\n<input type="file" role="listitem" />\n<input type="image" role="listitem" />\n<input type="month" role="listitem" />\n<input type="number" role="listitem" />\n<input type="password" role="listitem" />\n<input type="radio" role="listitem" />\n<input type="range" role="listitem" />\n<input type="reset" role="listitem" />\n<input type="search" role="listitem" />\n<input type="submit" role="listitem" />\n<input type="tel" role="listitem" />\n<input type="text" role="listitem" />\n<input type="time" role="listitem" />\n<input type="url" role="listitem" />\n<input type="week" role="listitem" />\n\n<menuitem role="listitem">\n</menuitem>\n<option class="foo" role="listitem"></option>\n<select class="foo" role="listitem"></select>\n<textarea class="foo" role="listitem"></textarea>\n<tr role="listitem"></tr>\n',
    },
    {
        rule: "a11y/noInteractiveElementToNoninteractiveRole",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<a href="http://x.y.z" role="button"></a>\n<a href="http://x.y.z" tabindex="0" role="button"></a>\n<button class="foo" role="button"></button>\n<Button class="foo" role="button"></Button>\n<BUTTON class="foo" role="button"></BUTTON>\n\n<input role="button" />\n<input type="button" role="button" />\n<input type="checkbox" role="button" />\n<input type="color" role="button" />\n<input type="date" role="button" />\n<input type="datetime" role="button" />\n<input type="datetime-local" role="button" />\n<input type="email" role="button" />\n<input type="file" role="button" />\n<input type="image" role="button" />\n<input type="month" role="button" />\n<input type="number" role="button" />\n<input type="password" role="button" />\n<input type="radio" role="button" />\n<input type="range" role="button" />\n<input type="reset" role="button" />\n<input type="search" role="button" />\n<input type="submit" role="button" />\n<input type="tel" role="button" />\n<input type="text" role="button" />\n<input type="time" role="button" />\n<input type="url" role="button" />\n<input type="week" role="button" />\n<input type="hidden" role="button" />\n\n<menuitem role="button">\n</menuitem>\n<option class="foo" role="button"></option>\n<select class="foo" role="button"></select>\n<textarea class="foo" role="button"></textarea>\n<tr role="button"></tr>\n\n<a role="button"></a>\n<a role="img"></a>\n<a tabIndex="0" role="button"></a>\n<a tabIndex="0" role="img"></a>\n<acronym role="button"></acronym>\n<address role="button"></address>\n<applet role="button"></applet>\n<aside role="button"></aside>\n<audio role="button"></audio>\n<b role="button"></b>\n<base role="button" />\n<bdi role="button"></bdi>\n<bdo role="button"></bdo>\n<big role="button"></big>\n<blink role="button"></blink>\n<blockquote role="button"></blockquote>\n\n<body role="button"></body>\n<br role="button" />\n<canvas role="button"></canvas>\n<canvas role="img"></canvas>\n<caption role="button"></caption>\n<center role="button"></center>\n<cite role="button"></cite>\n<code role="button"></code>\n<col role="button" />\n<colgroup role="button"></colgroup>\n<content role="button"></content>\n<data role="button"></data>\n<datalist role="button"></datalist>\n<del role="button"></del>\n<details role="button"></details>\n<dir role="button"></dir>\n<div role="button"></div>\n<div class="foo" role="button"></div>\n<div aria-hidden role="button"></div>\n<div aria-hidden="true" role="button"></div>\n<div role="button"></div>\n<div onkeyup="()=> void 0" aria-hidden="false" role="button"></div>\n<dl role="button"></dl>\n<em role="button"></em>\n<embed role="button" />\n<figcaption role="button"></figcaption>\n<font role="button"></font>\n<footer role="button"></footer>\n<frameset role="button"></frameset>\n\n<head role="button"></head>\n<header role="button"></header>\n<hgroup role="button"></hgroup>\n<html role="button">\n\n</html>\n<i role="button"></i>\n<iframe role="button"></iframe>\n<ins role="button"></ins>\n<kbd role="button"></kbd>\n<keygen role="button"></keygen>\n<label role="button"></label>\n<legend role="button"></legend>\n<link role="button" />\n<map role="button"></map>\n<mark role="button"></mark>\n<marquee role="button"></marquee>\n<menu role="button"></menu>\n<meta role="button" />\n<meter role="button"></meter>\n<noembed role="button"></noembed>\n<noscript role="button"></noscript>\n<object role="button"></object>\n<optgroup role="button"></optgroup>\n<output role="button"></output>\n<p role="button"></p>\n<param role="button" />\n<picture role="button"></picture>\n<pre role="button"></pre>\n<progress role="button"></progress>\n<q role="button"></q>\n<rp role="button"></rp>\n<rt role="button"></rt>\n<rtc role="button">\n</rtc>\n<ruby role="button"></ruby>\n<s role="button"></s>\n<samp role="button"></samp>\n<script role="button"></script>\n<section role="button"></section>\n<small role="button"></small>\n<source role="button" />\n<spacer role="button"></spacer>\n<span role="button"></span>\n<strike role="button"></strike>\n<strong role="button"></strong>\n<style role="button"></style>\n<sub role="button"></sub>\n<summary role="button"></summary>\n\n<sup role="button"></sup>\n<th role="button"></th>\n<time role="button"></time>\n<title role="button"></title>\n<track role="button" />\n<tt role="button"></tt>\n<u role="button"></u>\n<var role="button"></var>\n<video role="button"></video>\n<wbr role="button" />\n<xmp role="button"></xmp>\n\n<div role="button"></div>\n<div role="checkbox"></div>\n<div role="columnheader"></div>\n<div role="combobox"></div>\n<div role="grid"></div>\n<div role="gridcell"></div>\n<div role="link"></div>\n<div role="listbox"></div>\n<div role="menu"></div>\n<div role="menubar"></div>\n<div role="menuitem"></div>\n<div role="menuitemcheckbox"></div>\n<div role="menuitemradio"></div>\n<div role="option"></div>\n<div role="progressbar"></div>\n<div role="radio"></div>\n<div role="radiogroup"></div>\n<div role="row"></div>\n<div role="rowheader"></div>\n<div role="searchbox"></div>\n<div role="slider"></div>\n<div role="spinbutton"></div>\n<div role="switch"></div>\n<div role="tab"></div>\n<div role="textbox"></div>\n<div role="treeitem"></div>\n\n<div role="presentation"></div>\n<hr role="presentation" />\n<hr role="none" />\n\n<div role="command"></div>\n<div role="composite"></div>\n<div role="input"></div>\n<div role="landmark"></div>\n<div role="range"></div>\n<div role="roletype"></div>\n<div role="section"></div>\n<div role="sectionhead"></div>\n<div role="select"></div>\n<div role="structure"></div>\n<div role="tablist"></div>\n<div role="toolbar"></div>\n<div role="tree"></div>\n<div role="treegrid"></div>\n<div role="widget"></div>\n<div role="window"></div>\n\n<main role="button"></main>\n<area role="button" />\n<article role="button"></article>\n<article role="button"></article>\n<dd role="button"></dd>\n<dfn role="button"></dfn>\n<dt role="button"></dt>\n<fieldset role="button"></fieldset>\n<figure role="button"></figure>\n<form role="button"></form>\n<frame role="button"></frame>\n<h1 role="button"></h1>\n<h2 role="button"></h2>\n<h3 role="button"></h3>\n<h4 role="button"></h4>\n<h5 role="button"></h5>\n<h6 role="button"></h6>\n<hr role="button" />\n<img role="button" />\n<li role="button"></li>\n<li role="presentation"></li>\n<nav role="button"></nav>\n<ol role="button"></ol>\n<svg role="img"></svg>\n<table role="button"></table>\n<tbody role="button"></tbody>\n<td role="button"></td>\n<tfoot role="button"></tfoot>\n<thead role="button"></thead>\n<ul role="button"></ul>\n\n<div role="alert"></div>\n<div role="alertdialog"></div>\n<div role="application"></div>\n<div role="article"></div>\n<div role="banner"></div>\n<div role="cell"></div>\n<div role="complementary"></div>\n<div role="contentinfo"></div>\n<div role="definition"></div>\n<div role="dialog"></div>\n<div role="directory"></div>\n<div role="document"></div>\n<div role="feed"></div>\n<div role="figure"></div>\n<div role="form"></div>\n<div role="group"></div>\n<div role="heading"></div>\n<div role="img"></div>\n<div role="list"></div>\n<div role="listitem"></div>\n<div role="log"></div>\n<div role="main"></div>\n<div role="marquee"></div>\n<div role="math"></div>\n<div role="navigation"></div>\n<div role="note"></div>\n<div role="region"></div>\n<div role="rowgroup"></div>\n<div role="search"></div>\n<div role="separator"></div>\n<div role="scrollbar"></div>\n<div role="status"></div>\n<div role="table"></div>\n<div role="tabpanel"></div>\n<div role="term"></div>\n<div role="timer"></div>\n<div role="tooltip"></div>\n\n<picture>\n\t<source srcSet="/assets/head.webp" role=\'img\' type=\'image/webp\' />\n\t<img src="/assets/head.png" alt=\'An ASCII-style headshot\' />\n</picture>\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        options: {
            inputComponents: ["CustomInput"],
            labelAttributes: ["label"],
            labelComponents: ["CustomLabel"],
        },
        source: '<!-- should generate diagnostics -->\n<CustomLabel>\n\t<span>\n\t\t<CustomInput />\n\t</span>\n</CustomLabel>\n<CustomLabel aria-label="A label" />\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        options: {
            inputComponents: ["CustomInput"],
            labelAttributes: ["label"],
            labelComponents: ["CustomLabel"],
        },
        source: '<!-- should not generate diagnostics -->\n<CustomLabel>\n\t<span>\n\t\tA label\n\t\t<CustomInput />\n\t</span>\n</CustomLabel>\n<CustomLabel>\n\t<span label="A label">\n\t\t<CustomInput />\n\t</span>\n</CustomLabel>\n<CustomLabel for="js_id" label="A label" />\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        options: {
            inputComponents: ["CustomInput"],
            labelAttributes: [],
            labelComponents: [],
        },
        source: "<!-- should generate diagnostics -->\n<label>\n\t<span>\n\t\t<CustomInput />\n\t</span>\n</label>\n",
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        options: {
            inputComponents: ["CustomInput"],
            labelAttributes: [],
            labelComponents: [],
        },
        source: "<!-- should not generate diagnostics -->\n<label>\n\t<span>\n\t\tA label\n\t\t<CustomInput />\n\t</span>\n</label>\n",
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<label for="js_id"></label>\n<label for="js_id"><input /></label>\n<label for="js_id"><textarea></textarea></label>\n<label></label>\n<label>A label</label>\n<div><label></label><input /></div>\n<div><label>A label</label><input /></div>\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        options: {
            inputComponents: [],
            labelAttributes: ["label"],
            labelComponents: [],
        },
        source: '<!-- should generate diagnostics -->\n<label label="A label"></label>\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        options: {
            inputComponents: [],
            labelAttributes: ["label"],
            labelComponents: [],
        },
        source: '<!-- should not generate diagnostics -->\n<label for="js_id" label="A label"></label>\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        options: {
            inputComponents: [],
            labelAttributes: [],
            labelComponents: ["CustomLabel"],
        },
        source: '<!-- should generate diagnostics -->\n<CustomLabel aria-label="A label" />\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        options: {
            inputComponents: [],
            labelAttributes: [],
            labelComponents: ["CustomLabel"],
        },
        source: '<!-- should not generate diagnostics -->\n<CustomLabel for="js_id" aria-label="A label" />\n',
    },
    {
        rule: "a11y/noLabelWithoutControl",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<!-- Always valid -->\n<div></div>\n<CustomElement />\n<input type="hidden" />\n\n<!-- For element -->\n<label for="js_id"><span><span><span>A label</span></span></span></label>\n<label for="js_id" aria-label="A label"></label>\n<label for="js_id" aria-labelledby="A label"></label>\n\n<!-- Nesting valid -->\n<label>A label<input /></label>\n<label>A label<textarea></textarea></label>\n<label><img alt="A label" /><input /></label>\n<label><img aria-label="A label" /><input /></label>\n<label><span>A label<input /></span></label>\n<label><span><span>A label<input /></span></span></label>\n<label><span><span><span>A label<input /></span></span></span></label>\n<label><span><span><span><span>A label</span><input /></span></span></span></label>\n<label><span><span><span><span aria-label="A label"></span><input /></span></span></span></label>\n<label><span><span><span><input aria-label="A label" /></span></span></span></label>\n\n<!-- Other controls -->\n<label>foo<meter></meter></label>\n<label>foo<output></output></label>\n<label>foo<progress></progress></label>\n<label>foo<textarea></textarea></label>\n\n<label for="btn_id"><button id="btn_id">Button</button></label>\n<label>A label<button></button></label>\n\n<button type="button" id="burger">Menu</button>\n<label for="burger">Menu</label>\n',
    },
    {
        rule: "a11y/noNoninteractiveElementInteractions",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<div onclick="() => { }"></div>\n<main onclick="()=> void 0"></main>\n<article onclick="() => { }"></article>\n<Article onclick="() => { }"></Article>\n<ARTICLE onclick="() => { }"></ARTICLE>\n<aside onclick="() => { }"></aside>\n<blockquote onclick="() => { }"></blockquote>\n\n<body onclick="() => { }"></body>\n<br onclick="() => { }" />\n<caption onclick="() => { }"></caption>\n<dd onclick="() => { }"></dd>\n<details onclick="() => { }"></details>\n<dfn onclick="() => { }"></dfn>\n<dl onclick="() => { }"></dl>\n<dir onclick="() => { }"></dir>\n<dt onclick="() => { }"></dt>\n<fieldset onclick="() => { }"></fieldset>\n<figcaption onclick="() => { }"></figcaption>\n<figure onclick="() => { }"></figure>\n<footer onclick="() => { }"></footer>\n<form onclick="() => { }"></form>\n<frame onclick="() => { }" />\n<h1 onclick="() => { }"></h1>\n<h2 onclick="() => { }"></h2>\n<h3 onclick="() => { }"></h3>\n<h4 onclick="() => { }"></h4>\n<h5 onclick="() => { }"></h5>\n<h6 onclick="() => { }"></h6>\n<iframe onclick="() => { }"></iframe>\n<img onclick="() => { }" />\n<label onclick="() => { }"></label>\n<legend onclick="() => { }"></legend>\n<li onclick="() => { }"></li>\n<mark onclick="() => { }"></mark>\n<marquee onclick="() => { }"></marquee>\n<menu onclick="() => { }"></menu>\n<meter onclick="() => { }"></meter>\n<nav onclick="() => { }"></nav>\n<ol onclick="() => { }"></ol>\n<optgroup onclick="() => { }"></optgroup>\n<output onclick="() => { }"></output>\n<p onclick="() => { }"></p>\n<pre onclick="() => { }"></pre>\n<progress onclick="() => { }"></progress>\n<ruby onclick="() => { }"></ruby>\n<section onclick="() => { }" aria-label="Aardvark"></section>\n<section onclick="() => { }" aria-labelledby="js_1"></section>\n<table onclick="() => { }"></table>\n<tbody onclick="() => { }"></tbody>\n<td onclick="() => { }"></td>\n<tfoot onclick="() => { }"></tfoot>\n<thead onclick="() => { }"></thead>\n<time onclick="() => { }"></time>\n<ul onclick="() => { }"></ul>\n<ul contenteditable="false" onclick="() => { }"></ul>\n<div role="alert" onclick="() => { }"></div>\n<div role="alertdialog" onclick="() => { }"></div>\n<div role="application" onclick="() => { }"></div>\n<div role="banner" onclick="() => { }"></div>\n<div role="cell" onclick="() => { }"></div>\n<div role="complementary" onclick="() => { }"></div>\n<div role="contentinfo" onclick="() => { }"></div>\n<div role="definition" onclick="() => { }"></div>\n<div role="dialog" onclick="() => { }"></div>\n<div role="directory" onclick="() => { }"></div>\n<div role="document" onclick="() => { }"></div>\n<div role="feed" onclick="() => { }"></div>\n<div role="figure" onclick="() => { }"></div>\n<div role="form" onclick="() => { }"></div>\n<div role="group" onclick="() => { }"></div>\n<div role="heading" onclick="() => { }"></div>\n<div role="img" onclick="() => { }"></div>\n<div role="list" onclick="() => { }"></div>\n<div role="listitem" onclick="() => { }"></div>\n<div role="log" onclick="() => { }"></div>\n<div role="main" onclick="() => { }"></div>\n<div role="marquee" onclick="() => { }"></div>\n<div role="math" onclick="() => { }"></div>\n<div role="navigation" onclick="() => { }"></div>\n<div role="note" onclick="() => { }"></div>\n<div role="region" onclick="() => { }"></div>\n<div role="rowgroup" onclick="() => { }"></div>\n<div role="search" onclick="() => { }"></div>\n<div role="status" onclick="() => { }"></div>\n<div role="table" onclick="() => { }"></div>\n<div role="tabpanel" onclick="() => { }"></div>\n<div role="term" onclick="() => { }"></div>\n<div role="timer" onclick="() => { }"></div>\n<div role="tooltip" onclick="() => { }"></div>\n<div role="progressbar" onclick="() => { }"></div>\n',
    },
    {
        rule: "a11y/noNoninteractiveElementInteractions",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<input onclick="()=> void 0" />\n<input type="button" onclick="()=> void 0" />\n<input type="checkbox" onclick="()=> void 0" />\n<input type="color" onclick="()=> void 0" />\n\n<!-- Interactive element -->\n<a onclick="()=> void 0"></a>\n<area onclick="() => { }" />\n<button onclick="()=> void 0"></button>\n<dialog onkeyup="() => { }"></dialog>\n<Button onclick="()=> void 0"></Button>\n<BUTTON onclick="()=> void 0"></BUTTON>\n<menuitem onclick="() => { }">\n</menuitem>\n<option onclick="()=> void 0" class="foo"></option>\n<select onclick="()=> void 0" class="foo"></select>\n<textarea onclick="()=> void 0" class="foo"></textarea>\n<tr onclick="() => { }"></tr>\n\n<!-- Element attributed with an interactive role -->\n<div role="button" onclick="() => { }"></div>\n<div role="checkbox" onclick="() => { }"></div>\n<div role="combobox" onclick="() => { }"></div>\n<div role="gridcell" onclick="() => { }"></div>\n<div role="link" onclick="() => { }"></div>\n<div role="listbox" onclick="() => { }"></div>\n<div role="menuitem" onclick="() => { }"></div>\n<div role="menuitemcheckbox" onclick="() => { }"></div>\n<div role="menuitemradio" onclick="() => { }"></div>\n<div role="option" onclick="() => { }"></div>\n<div role="radio" onclick="() => { }"></div>\n<div role="row" onclick="() => { }"></div>\n<div role="scrollbar" onclick="() => { }"></div>\n<div role="searchbox" onclick="() => { }"></div>\n<div role="slider" onclick="() => { }"></div>\n<div role="spinbutton" onclick="() => { }"></div>\n<div role="switch" onclick="() => { }"></div>\n<div role="tab" onclick="() => { }"></div>\n<div role="textbox" onclick="() => { }"></div>\n\n<!-- Presentation role -->\n<div role="presentation" onclick="() => { }"></div>\n\n<div onclick="() => { }" aria-hidden="true"></div>\n',
    },
    {
        rule: "a11y/noNoninteractiveElementToInteractiveRole",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<h1 role="checkbox"></h1>\n<h1 role="radio"></h1>\n<h1 role="button"></h1>\n<h1 role="combobox"></h1>\n<h1 role="scrollbar"></h1>\n<ol role="menuitem"></ol>\n<main role="button"></main>\n<article role="button"></article>\n<Article role="button"></Article>\n<ARTICLE role="button"></ARTICLE>\n<aside role="button"></aside>\n<blockquote role="button"></blockquote>\n<body role="button"></body>\n<br role="button" />\n<caption role="button"></caption>\n<dd role="button"></dd>\n<details role="button"></details>\n<dir role="button"></dir>\n<dfn role="button"></dfn>\n<dt role="button"></dt>\n<fieldset role="button"></fieldset>\n<figcaption role="button"></figcaption>\n<figure role="button"></figure>\n<footer role="button"></footer>\n<form role="button"></form>\n<frame role="button" />\n<h1 role="button"></h1>\n<h2 role="button"></h2>\n<h3 role="button"></h3>\n<h4 role="button"></h4>\n<h5 role="button"></h5>\n<h6 role="button"></h6>\n<iframe role="button"></iframe>\n<img role="button" />\n<label role="button"></label>\n<legend role="button"></legend>\n<li role="button"></li>\n<mark role="button"></mark>\n<marquee role="button" />\n<menu role="button"></menu>\n<meter role="button"></meter>\n<nav role="button"></nav>\n<ol role="button"></ol>\n<optgroup role="button"></optgroup>\n<output role="button"></output>\n<pre role="button"></pre>\n<progress role="button"></progress>\n<ruby role="button"></ruby>\n<table role="button"></table>\n<tbody role="button"></tbody>\n<td role="button"></td>\n<tfoot role="button"></tfoot>\n<thead role="button"></thead>\n<time role="button"></time>\n<ul role="button"></ul>\n<main role="menuitem"></main>\n<article role="menuitem"></article>\n<dd role="menuitem"></dd>\n<dfn role="menuitem"></dfn>\n<dt role="menuitem"></dt>\n<fieldset role="menuitem"></fieldset>\n<figure role="menuitem"></figure>\n<form role="menuitem"></form>\n<frame role="menuitem" />\n<h1 role="menuitem"></h1>\n<h2 role="menuitem"></h2>\n<h3 role="menuitem"></h3>\n<h4 role="menuitem"></h4>\n<h5 role="menuitem"></h5>\n<h6 role="menuitem"></h6>\n<hr role="menuitem" />\n<img role="menuitem" />\n<nav role="menuitem"></nav>\n<ol role="menuitem"></ol>\n<p role="button"></p>\n<section role="button" aria-label="Aardletk"></section>\n<tbody role="menuitem"></tbody>\n<td role="menuitem"></td>\n<tfoot role="menuitem"></tfoot>\n<thead role="menuitem"></thead>\n',
    },
    {
        rule: "a11y/noNoninteractiveElementToInteractiveRole",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<span role="button"></span>\n<a tabIndex="0" role="button"></a>\n<a href="http://x.y.z" role="button"></a>\n<a href="http://x.y.z" tabIndex="0" role="button"></a>\n<area role="button" />\n<area role="menuitem" />\n<button className="foo" role="button"></button>\n<Button className="foo" role="button"></Button>\n<BUTTON className="foo" role="button"></BUTTON>\n<input role="button" />\n<input type="button" role="button" />\n<input type="checkbox" role="button" />\n<input type="color" role="button" />\n<input type="date" role="button" />\n<input type="datetime" role="button" />\n<input type="datetime-local" role="button" />\n<input type="email" role="button" />\n<input type="file" role="button" />\n<input type="image" role="button" />\n<input type="month" role="button" />\n<input type="number" role="button" />\n<input type="password" role="button" />\n<input type="radio" role="button" />\n<input type="range" role="button" />\n<input type="reset" role="button" />\n<input type="search" role="button" />\n<input type="submit" role="button" />\n<input type="tel" role="button" />\n<input type="text" role="button" />\n<input type="time" role="button" />\n<input type="url" role="button" />\n<input type="week" role="button" />\n<menuitem role="button">\n</menuitem>\n<option className="foo" role="button"></option>\n<select className="foo" role="button"></select>\n<textarea className="foo" role="button"></textarea>\n<tr role="button"></tr>\n<tr role="presentation"></tr>\n<a tabIndex="0" role="img"></a>\n<a href="http://x.y.z" role="img"></a>\n<a href="http://x.y.z" tabIndex="0" role="img"></a>\n<input role="img" />\n<input type="img" role="img" />\n<input type="checkbox" role="img" />\n<input type="color" role="img" />\n<input type="date" role="img" />\n<input type="datetime" role="img" />\n<input type="datetime-local" role="img" />\n<input type="email" role="img" />\n<input type="file" role="img" />\n<input type="image" role="img" />\n<input type="month" role="img" />\n<input type="number" role="img" />\n<input type="password" role="img" />\n<input type="radio" role="img" />\n<input type="range" role="img" />\n<input type="reset" role="img" />\n<input type="search" role="img" />\n<input type="submit" role="img" />\n<input type="tel" role="img" />\n<input type="text" role="img" />\n<input type="time" role="img" />\n<input type="url" role="img" />\n<input type="week" role="img" />\n<menuitem role="img">\n</menuitem>\n<option className="foo" role="img"></option>\n<select className="foo" role="img"></select>\n<textarea className="foo" role="img"></textarea>\n<tr role="img"></tr>\n<a tabIndex="0" role="listitem"></a>\n<a href="http://x.y.z" role="listitem"></a>\n<a href="http://x.y.z" tabIndex="0" role="listitem"></a>\n<input role="listitem" />\n<input type="listitem" role="listitem" />\n<input type="checkbox" role="listitem" />\n<input type="color" role="listitem" />\n<input type="date" role="listitem" />\n<input type="datetime" role="listitem" />\n<input type="datetime-local" role="listitem" />\n<input type="email" role="listitem" />\n<input type="file" role="listitem" />\n<input type="image" role="listitem" />\n<input type="month" role="listitem" />\n<input type="number" role="listitem" />\n<input type="password" role="listitem" />\n<input type="radio" role="listitem" />\n<input type="range" role="listitem" />\n<input type="reset" role="listitem" />\n<input type="search" role="listitem" />\n<input type="submit" role="listitem" />\n<input type="tel" role="listitem" />\n<input type="text" role="listitem" />\n<input type="time" role="listitem" />\n<input type="url" role="listitem" />\n<input type="week" role="listitem" />\n<menuitem role="listitem">\n</menuitem>\n<option className="foo" role="listitem"></option>\n<select className="foo" role="listitem"></select>\n<textarea className="foo" role="listitem"></textarea>\n<tr role="listitem"></tr>\n<tr role="menu"></tr>\n<tr role="menuitem"></tr>\n<tr role="option"></tr>\n<tr role="presentation"></tr>\n<tr role="tabpanel"></tr>\n<tr role="tree"></tr>\n<tr role="treegrid"></tr>\n<tr role="treeitem"></tr>\n<li role="treeitem"></li>\n',
    },
    {
        rule: "a11y/noNoninteractiveTabindex",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<div tabindex="0"></div>\n<div role="article" tabindex="0"></div>\n<article tabindex="0"></article>\n<span tabindex="1"></span>',
    },
    {
        rule: "a11y/noNoninteractiveTabindex",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<div></div>\n<div tabindex="-1"></div>\n<button tabindex="0"></button>\n<a href="#" tabindex="0"></a>\n<div role="button" tabindex="0"></div>\n<article tabindex="-1"></article>',
    },
    {
        rule: "a11y/noPositiveTabindex",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<div tabindex="1"></div>\n<div tabindex="5"></div>\n<button tabindex="2"></button>\n<a href="#" tabindex="10"></a>\n<input tabindex="99" />\n',
    },
    {
        rule: "a11y/noPositiveTabindex",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<div tabindex="0"></div>\n<div tabindex="-1"></div>\n<button tabindex="0"></button>\n<a href="#" tabindex="-1"></a>\n<input tabindex="0" />\n<div></div>\n',
    },
    {
        rule: "a11y/noRedundantAlt",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<img alt="Photo of friend." />\n<img alt="Picture of friend." />\n<img alt="Image of friend." />\n<img alt="PhOtO of friend." />\n<img alt="piCTUre of friend." />\n<img alt="imAGE of friend." />\n<img alt="image of cool person" aria-hidden="false" />\n<IMG alt="imAGE of friend." />\n',
    },
    {
        rule: "a11y/noRedundantAlt",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<img alt="foo" />\n<img alt="picture of me taking a photo of an image" aria-hidden />\n<img aria-hidden alt="photo of image" />\n<img aria-hidden="true" alt="photo of image" />\n<img ALt="foo" />\n<a />\n<img />\n<IMG />\n<img aria-hidden="false" alt="Doing cool things." />\n<ux-Layout>test</ux-Layout>\n<img alt />\n',
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<article role="article"></article>\n<button role="button"></button>\n<h1 role="heading" aria-level="1">title</h1>\n<dialog role="dialog"></dialog>\n<input type="checkbox" role="checkbox" />\n<figure role="figure"></figure>\n<form role="form"></form>\n<fieldset role="group"></fieldset>\n<img src="foo" alt="bar" role="img" />\n<img alt="" role="presentation" />\n<a href="#" role="link"></a>\n<ol role="list"></ol>\n<ul role="list"></ul>\n<select name="name" role="combobox"></select>\n<select name="name" multiple size="4" role="listbox"></select>\n<li role="listitem"></li>\n<nav role="navigation"></nav>\n<tr role="row"></tr>\n<tbody role="rowgroup"></tbody>\n<tfoot role="rowgroup"></tfoot>\n<thead role="rowgroup"></thead>\n<input type="search" role="searchbox" />\n<table role="table"></table>\n<textarea role="textbox"></textarea>\n<input type="text" role="textbox" />\n<button role="button presentation"></button>\n<nav role="navigation link"></nav>\n',
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<b role="generic">x</b>\n<bdi role="generic">x</bdi>\n<bdo role="generic">x</bdo>\n<div role="generic">x</div>\n<span role="generic">x</span>\n<i role="generic">x</i>\n<pre role="generic">x</pre>\n<q role="generic">x</q>\n<samp role="generic">x</samp>\n<small role="generic">x</small>\n<u role="generic">x</u>\n',
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.html",
        options: { ignoreElements: ["button", "NAV"] },
        source: '<!-- should generate diagnostics -->\n<article role="article"></article>\n<ul role="list"></ul>\n',
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<article role="presentation"></article>\n<span></span>\n<div></div>\n<button role="presentation button"></button>\n<button role="invalid presentation"></button>\n<nav role="link navigation"></nav>\n',
    },
    {
        rule: "a11y/noRedundantRoles",
        file: "a.html",
        options: { ignoreElements: ["button", "NAV"] },
        source: '<!-- should not generate diagnostics -->\n<button role="button"></button>\n<BUTTON role="button"></BUTTON>\n<nav role="navigation"></nav>\n',
    },
    {
        rule: "a11y/noStaticElementInteractions",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<div onclick="() => void 0"></div>\n<div onkeyup="() => void 0" aria-hidden="false"></div>\n\n<!-- Static elements; no inherent role -->\n<a onclick="() => void 0"></a>\n<a onclick="() => {}"></a>\n<a tabindex="0" onclick="() => void 0"></a>\n<area onclick="() => {}" />\n<b onclick="() => {}"></b>\n<base onclick="() => {}" />\n<bdi onclick="() => {}"></bdi>\n<bdo onclick="() => {}"></bdo>\n\n<body onclick="() => {}"></body>\n<cite onclick="() => {}"></cite>\n<col onclick="() => {}" />\n<colgroup onclick="() => {}"></colgroup>\n<data onclick="() => {}"></data>\n<div onclick="() => {}"></div>\n\n<head onclick="() => {}"></head>\n<header onclick="() => {}"></header>\n<hgroup onclick="() => {}"></hgroup>\n<i onclick="() => {}"></i>\n<kbd onclick="() => {}"></kbd>\n\n<map onclick="() => {}"></map>\n<meta onclick="() => {}" />\n<noscript onclick="() => {}"></noscript>\n<object onclick="() => {}"></object>\n<picture onclick="() => {}"></picture>\n<q onclick="() => {}"></q>\n<rp onclick="() => {}"></rp>\n<rt onclick="() => {}"></rt>\n<s onclick="() => {}"></s>\n<samp onclick="() => {}"></samp>\n<script onclick="() => {}"></script>\n<section onclick="() => {}"></section>\n<small onclick="() => {}"></small>\n<source onclick="() => {}" />\n<span onclick="() => {}"></span>\n<style onclick="() => {}"></style>\n<title onclick="() => {}"></title>\n<track onclick="() => {}" />\n<u onclick="() => {}"></u>\n<var onclick="() => {}"></var>\n<wbr onclick="() => {}" />\n\n<!-- Handlers -->\n<div onkeydown="() => {}"></div>\n<div onkeypress="() => {}"></div>\n<div onkeyup="() => {}"></div>\n<div onclick="() => {}"></div>\n<div onmousedown="() => {}"></div>\n<div onmouseup="() => {}"></div>\n\n<!-- Presentation is a special case role that indicates intentional static semantics -->\n<div role="presentation" onclick="() => {}"></div>\n<div role="presentation" onkeydown="() => {}"></div>\n\n<!-- HTML elements attributed with an abstract role -->\n<div role="command" onclick="() => {}"></div>\n<div role="composite" onclick="() => {}"></div>\n<div role="input" onclick="() => {}"></div>\n<div role="landmark" onclick="() => {}"></div>\n<div role="range" onclick="() => {}"></div>\n<div role="roletype" onclick="() => {}"></div>\n<div role="sectionhead" onclick="() => {}"></div>\n<div role="select" onclick="() => {}"></div>\n<div role="structure" onclick="() => {}"></div>\n<div role="widget" onclick="() => {}"></div>\n<div role="window" onclick="() => {}"></div>\n',
    },
    {
        rule: "a11y/noStaticElementInteractions",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<div></div>\n<div class="foo"></div>\n<div onclick="() => void 0" aria-hidden="true"></div>\n<input type="button" onclick="() => void 0" />\n<input type="checkbox" onclick="() => void 0" />\n<input type="color" onclick="() => void 0" />\n<input type="date" onclick="() => void 0" />\n<input type="datetime" onclick="() => void 0" />\n<input type="datetime-local" onclick="() => void 0" />\n<input type="email" onclick="() => void 0" />\n<input type="file" onclick="() => void 0" />\n<input type="hidden" onclick="() => void 0" />\n<input type="image" onclick="() => void 0" />\n<input type="month" onclick="() => void 0" />\n<input type="number" onclick="() => void 0" />\n<input type="password" onclick="() => void 0" />\n<input type="radio" onclick="() => void 0" />\n<input type="range" onclick="() => void 0" />\n<input type="reset" onclick="() => void 0" />\n<input type="search" onclick="() => void 0" />\n<input type="submit" onclick="() => void 0" />\n<input type="tel" onclick="() => void 0" />\n<input type="text" onclick="() => void 0" />\n<input type="time" onclick="() => void 0" />\n<input type="url" onclick="() => void 0" />\n<input type="week" onclick="() => void 0" />\n<button onclick="() => void 0" class="foo"></button>\n<datalist onclick="() => {}"></datalist>\n<option onclick="() => void 0" class="foo"></option>\n<select onclick="() => void 0" class="foo"></select>\n<textarea onclick="() => void 0" class="foo"></textarea>\n<a onclick="() => void 0" href="http://x.y.z"></a>\n<a onclick="() => void 0" href="http://x.y.z" tabindex="0"></a>\n<audio onclick="() => {}"></audio>\n<form onclick="() => {}"></form>\n<form onsubmit="() => {}"></form>\n\n<div role="button" onclick="() => {}"></div>\n<div role="checkbox" onclick="() => {}"></div>\n<div role="combobox" onclick="() => {}"></div>\n<div role="gridcell" onclick="() => {}"></div>\n<div role="link" onclick="() => {}"></div>\n<div role="menuitem" onclick="() => {}"></div>\n<div role="menuitemcheckbox" onclick="() => {}"></div>\n<div role="menuitemradio" onclick="() => {}"></div>\n<div role="option" onclick="() => {}"></div>\n<div role="radio" onclick="() => {}"></div>\n<div role="searchbox" onclick="() => {}"></div>\n<div role="slider" onclick="() => {}"></div>\n<div role="spinbutton" onclick="() => {}"></div>\n<div role="switch" onclick="() => {}"></div>\n<div role="tab" onclick="() => {}"></div>\n<div role="textbox" onclick="() => {}"></div>\n<div oncopy="() => {}"></div>\n<div oncut="() => {}"></div>\n<div onpaste="() => {}"></div>\n<div oncompositionend="() => {}"></div>\n<div oncompositionstart="() => {}"></div>\n<div oncompositionupdate="() => {}"></div>\n<div onchange="() => {}"></div>\n<div oninput="() => {}"></div>\n<div onsubmit="() => {}"></div>\n<div onselect="() => {}"></div>\n<div ontouchcancel="() => {}"></div>\n<div ontouchend="() => {}"></div>\n<div ontouchmove="() => {}"></div>\n<div ontouchstart="() => {}"></div>\n<div onscroll="() => {}"></div>\n<div onwheel="() => {}"></div>\n<div onabort="() => {}"></div>\n<div oncanplay="() => {}"></div>\n<div oncanplaythrough="() => {}"></div>\n<div ondurationchange="() => {}"></div>\n<div onemptied="() => {}"></div>\n<div onencrypted="() => {}"></div>\n<div onended="() => {}"></div>\n<div onerror="() => {}"></div>\n<div onloadeddata="() => {}"></div>\n<div onloadedmetadata="() => {}"></div>\n<div onloadstart="() => {}"></div>\n<div onpause="() => {}"></div>\n<div onplay="() => {}"></div>\n<div onplaying="() => {}"></div>\n<div onprogress="() => {}"></div>\n<div onratechange="() => {}"></div>\n<div onseeked="() => {}"></div>\n<div onseeking="() => {}"></div>\n<div onstalled="() => {}"></div>\n<div onsuspend="() => {}"></div>\n<div ontimeupdate="() => {}"></div>\n<div onvolumechange="() => {}"></div>\n<div onwaiting="() => {}"></div>\n<div onload="() => {}"></div>\n<div onerror="() => {}"></div>\n<div onanimationstart="() => {}"></div>\n<div onanimationend="() => {}"></div>\n<div onanimationiteration="() => {}"></div>\n<div ontransitionend="() => {}"></div>\n\n<!-- HTML elements with an inherent, non-interactive role -->\n<address onclick="() => {}"></address>\n<article onclick="() => {}"></article>\n<article ondblclick="() => void 0"></article>\n<aside onclick="() => {}"></aside>\n<blockquote onclick="() => {}"></blockquote>\n<br onclick="() => {}" />\n<canvas onclick="() => {}"></canvas>\n<caption onclick="() => {}"></caption>\n<code onclick="() => {}"></code>\n<details onclick="() => {}"></details>\n<dd onclick="() => {}"></dd>\n<del onclick="() => {}"></del>\n<dfn onclick="() => {}"></dfn>\n\n<dl onclick="() => {}"></dl>\n<dt onclick="() => {}"></dt>\n<em onclick="() => {}"></em>\n<embed onclick="() => {}" />\n<fieldset onclick="() => {}"></fieldset>\n<figcaption onclick="() => {}"></figcaption>\n<figure onclick="() => {}"></figure>\n<h1 onclick="() => {}"></h1>\n<h2 onclick="() => {}"></h2>\n<h3 onclick="() => {}"></h3>\n<h4 onclick="() => {}"></h4>\n<h5 onclick="() => {}"></h5>\n<h6 onclick="() => {}"></h6>\n<hr onclick="() => {}" />\n<html onclick="() => {}">\n\n</html>\n<iframe onclick="() => {}"></iframe>\n<img onclick="() => {}" />\n<ins onclick="() => {}"></ins>\n<label onclick="() => {}"></label>\n<legend onclick="() => {}"></legend>\n<li onclick="() => {}"></li>\n<main onclick="() => void 0"></main>\n<mark onclick="() => {}"></mark>\n<menu onclick="() => {}"></menu>\n<meter onclick="() => {}"></meter>\n<nav onclick="() => {}"></nav>\n<ol onclick="() => {}"></ol>\n<optgroup onclick="() => {}"></optgroup>\n<output onclick="() => {}"></output>\n<p onclick="() => {}"></p>\n<pre onclick="() => {}"></pre>\n<progress onclick="() => {}"></progress>\n<ruby onclick="() => {}"></ruby>\n<section onclick="() => {}" aria-label="Aa"></section>\n<section onclick="() => {}" aria-labelledby="js_1"></section>\n<strong onclick="() => {}"></strong>\n<sub onclick="() => {}"></sub>\n<sup onclick="() => {}"></sup>\n<table onclick="() => {}"></table>\n<tbody onclick="() => {}"></tbody>\n<tfoot onclick="() => {}"></tfoot>\n<th onclick="() => {}"></th>\n<thead onclick="() => {}"></thead>\n<time onclick="() => {}"></time>\n<tr onclick="() => {}"></tr>\n<video onclick="() => {}"></video>\n<ul onclick="() => {}"></ul>\n\n<!-- HTML elements attributed with a non-interactive role -->\n<div role="listbox" onclick="() => {}"></div>\n<div role="progressbar" onclick="() => {}"></div>\n<div role="row" onclick="() => {}"></div>\n<div role="separator" onclick="() => {}"></div>\n<div role="scrollbar" onclick="() => {}"></div>\n<td onclick="() => {}"></td>\n',
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<svg>foo</svg>\n<svg>\n\t<title></title>\n\t<circle />\n</svg>\n<svg>\n\t<rect />\n\t<rect />\n\t<g>\n\t\t<title>foo</title>\n\t\t<circle />\n\t\t<circle />\n\t</g>\n</svg>\n<svg role="img" title="title">\n\t<span id="">foo</span>\n</svg>\n<svg role="img" aria-labelledby="title">\n\t<span id="title2">foo</span>\n</svg>\n<svg role="">\n\t<span>implicit role</span>\n</svg>\n<svg role="graphics-symbol">\n\t<rect />\n</svg>\n<svg role="img presentation">\n\t<rect />\n</svg>\n',
    },
    {
        rule: "a11y/noSvgWithoutTitle",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<svg>\n\t<title>Pass</title>\n\t<circle />\n</svg>\n<svg role="img" aria-label="title">\n\t<title id="title">Pass</title>\n</svg>\n<svg role="img" aria-label="title">\n\t<span>Pass</span>\n</svg>\n<svg role="img" aria-label="title">\n\t<span id="sample">Pass</span>\n</svg>\n<svg role="img" aria-labelledby="title">\n\t<title id="title">Pass</title>\n</svg>\n<svg role="graphics-symbol">\n\t<title>Pass</title>\n\t<rect />\n</svg>\n<svg role="graphics-symbol img">\n\t<title>Pass</title>\n\t<rect />\n</svg>\n<svg role="img" aria-labelledby="title">\n\t<span id="title">Pass</span>\n</svg>\n<svg role="">\n\t<title>implicit role</title>\n\t<span>Pass</span>\n</svg>\n\n<svg aria-hidden="true">\n\t<defs>\n\t\t<pattern>\n\t\t\t<path d="M.5 200V.5H200" fill="none" />\n\t\t</pattern>\n\t</defs>\n</svg>\n',
    },
    {
        rule: "a11y/useAltText",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n\n<!-- img without alt -->\n<img src="image.png" />\n<img src="image.png" class="photo" />\n\n<!-- area without alt -->\n<area href="foo" />\n<map name="map"><area shape="rect" coords="0,0,100,100" href="link" /></map>\n\n<!-- input type="image" without alt -->\n<input type="image" src="submit.png" />\n<input type="image" src="button.png" name="submit" />\n\n<!-- object without title -->\n<object data="movie.swf"></object>\n<object data="document.pdf" type="application/pdf"></object>\n',
    },
    {
        rule: "a11y/useAltText",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n\n<!-- img with alt -->\n<img src="image.png" alt="A beautiful landscape" />\n<img src="photo.jpg" alt="Profile picture" />\n\n<!-- img with empty alt (decorative) -->\n<img src="decorative.png" alt="" />\n\n<!-- img with aria-label -->\n<img src="image.png" aria-label="Description" />\n\n<!-- img with aria-labelledby -->\n<img src="image.png" aria-labelledby="desc-id" />\n\n<!-- img with aria-hidden="true" -->\n<img src="decorative.png" aria-hidden="true" />\n\n<!-- area with alt -->\n<map name="map">\n    <area shape="rect" coords="0,0,100,100" href="link" alt="Link area" />\n</map>\n\n<!-- area with aria-label -->\n<area href="foo" aria-label="Link description" />\n\n<!-- input type="image" with alt -->\n<input type="image" src="submit.png" alt="Submit form" />\n\n<!-- input type="image" with aria-label -->\n<input type="image" src="button.png" aria-label="Click me" />\n\n<!-- input type="image" with aria-labelledby -->\n<input type="image" src="button.png" aria-labelledby="button-desc" />\n\n<!-- input type="text" doesn\'t need alt -->\n<input type="text" />\n<input type="submit" value="Submit" />\n\n<!-- object with title -->\n<object data="movie.swf" title="Video player"></object>\n\n<!-- object with aria-label -->\n<object data="document.pdf" aria-label="PDF document"></object>\n\n<!-- object with aria-labelledby -->\n<object data="app.swf" aria-labelledby="app-title"></object>\n\n<!-- object with aria-hidden -->\n<object data="decorative.swf" aria-hidden="true"></object>\n\n<!-- Case insensitivity in HTML -->\n<IMG src="image.png" alt="Image" />\n<AREA href="link" alt="Link" />\n<INPUT type="image" alt="Submit" />\n<OBJECT data="file.pdf" title="PDF"></OBJECT>\n',
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n\n<!-- Empty anchor -->\n<a></a>\n\n<!-- Self-closing anchor (void-like usage) -->\n<a />\n\n<!-- Case insensitive - uppercase anchor -->\n<A></A>\n\n<!-- Anchor with only whitespace -->\n<a>    </a>\n\n<!-- Anchor with aria-hidden attribute -->\n<a aria-hidden="true">content</a>\n\n<!-- Anchor with aria-hidden (no value = truthy) -->\n<a aria-hidden>content</a>\n\n<!-- All children hidden with aria-hidden -->\n<a><span aria-hidden="true">content</span></a>\n\n<!-- Nested hidden content -->\n<a><div aria-hidden="true"><span>nested content</span></div></a>\n\n<!-- Empty aria-label should still be invalid -->\n<a aria-label=""></a>\n\n<!-- Whitespace-only aria-label should still be invalid -->\n<a aria-label="   "></a>\n\n<!-- Empty title should still be invalid -->\n<a title=""></a>\n\n<!-- Whitespace-only title should still be invalid -->\n<a title="   "></a>\n\n<!-- Image without alt attribute -->\n<a><img /></a>\n\n<!-- Image with empty alt attribute -->\n<a><img alt="" /></a>\n\n<!-- Image with whitespace-only alt attribute -->\n<a><img alt="   " /></a>\n\n<!-- Void elements that never provide accessible content -->\n<a><br /></a>\n\n<a><hr /></a>\n\n<a><wbr /></a>\n\n<!-- Hidden input is not accessible -->\n<a><input type="hidden" /></a>\n\n<!-- Labels alone do not provide anchor content -->\n<a aria-label="Navigate to home page"></a>\n<a title="Go to homepage"></a>\n<a aria-label="Home" title="Navigate home"></a>\n<a aria-labelledby="home-label"></a>\n<a aria-label="Home" />\n<a title="Home">    </a>\n<a aria-label="Home"><span aria-hidden="true">Home</span></a>\n',
    },
    {
        rule: "a11y/useAnchorContent",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n\n<!-- Simple text content -->\n<a>content</a>\n\n<!-- Nested text content -->\n<a><span>content</span></a>\n\n<!-- Mixed content with some hidden -->\n<a><span aria-hidden="true"></span>content</a>\n\n<!-- Text content with nested elements -->\n<a><div aria-hidden="true"></div>content</a>\n\n<!-- aria-hidden="false" should not hide content -->\n<a aria-hidden="false">content</a>\n\n<!-- Nested content with aria-hidden="false" -->\n<a><span aria-hidden="false">content</span></a>\n\n<!-- Image with alt text (self-closing provides content) -->\n<a><img alt="description" /></a>\n\n<!-- Link with title attribute and content -->\n<a title="Home">Home</a>\n\n<!-- Anchor with aria-label attribute and content -->\n<a aria-label="Navigate to home page">Home</a>\n\n<!-- Anchor with title attribute and nested content -->\n<a title="Go to homepage"><span>Home</span></a>\n\n<!-- Anchor with both aria-label and title -->\n<a aria-label="Home" title="Navigate home">Home</a>\n',
    },
    {
        rule: "a11y/useAriaActivedescendantWithTabindex",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<div aria-activedescendant="some-id"></div>\n<span aria-activedescendant="some-id"></span>\n<a aria-activedescendant="some-id"></a>\n',
    },
    {
        rule: "a11y/useAriaActivedescendantWithTabindex",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<div aria-activedescendant="some-id" tabindex="0"></div>\n<div aria-activedescendant="some-id" tabindex="-1"></div>\n<input aria-activedescendant="some-id" />\n<button aria-activedescendant="some-id"></button>\n<select aria-activedescendant="some-id"></select>\n<textarea aria-activedescendant="some-id"></textarea>\n<a href="#" aria-activedescendant="some-id"></a>\n<div></div>\n<div tabindex="0"></div>\n',
    },
    {
        rule: "a11y/useAriaPropsForRole",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<span role="checkbox"></span>\n<span role="combobox" aria-controls="true"></span>\n<span role="heading"></span>\n<span role="menuitemcheckbox"></span>\n<span role="menuitemradio"></span>\n<span role="meter"></span>\n<span role="radio"></span>\n<span role="scrollbar" aria-valuemin="0"></span>\n<span role="scrollbar" aria-controls="123"></span>\n<span role="scrollbar" aria-valuemin="0" aria-valuenow="100"></span>\n<span\n\trole="scrollbar"\n\taria-valuemin="0"\n\taria-valuemax="100"\n\taria-orientation="horizontal"\n></span>\n<span role="separator" tabindex="0"></span>\n<span role="slider" aria-valuemin="0"></span>\n<span role="slider" aria-valuemax="100"></span>\n<span role="slider" aria-valuemin="0" aria-valuemax="100"></span>\n<span role="switch"></span>\n',
    },
    {
        rule: "a11y/useAriaPropsForRole",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<span role="checkbox" aria-checked="true"></span>\n<span role="combobox" aria-controls="true" aria-expanded="true"></span>\n<span role="heading" aria-level="1"></span>\n<span role="menuitemcheckbox" aria-checked="true"></span>\n<span role="menuitemradio" aria-checked="true"></span>\n<span role="meter" aria-valuenow="50"></span>\n<span role="radio" aria-checked="true"></span>\n<span\n\trole="scrollbar"\n\taria-valuemax="100"\n\taria-valuemin="0"\n\taria-valuenow="50"\n\taria-orientation="horizontal"\n\taria-controls="123"\n></span>\n<span\n\trole="separator"\n\ttabindex="0"\n\taria-valuemax="100"\n\taria-valuemin="0"\n\taria-valuenow="50"\n></span>\n<span role="separator"></span>\n<span\n\trole="slider"\n\taria-valuemax="100"\n\taria-valuemin="0"\n\taria-valuenow="50"\n></span>\n<span role="switch" aria-checked="true"></span>\n\n<span role="button"></span>\n<span role="link"></span>\n<span role="option" aria-selected="true"></span>\n<span\n\trole="spinbutton"\n\taria-valuemax="100"\n\taria-valuemin="0"\n\taria-valuenow="50"\n></span>\n',
    },
    {
        rule: "a11y/useAriaPropsSupportedByRole",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<a href="#" aria-checked="true"></a>\n<a href="#" aria-checked></a>\n<area href="#" aria-checked="true" />\n<img alt="foobar" aria-checked="true" />\n<menu type="toolbar" aria-checked="true"></menu>\n<aside aria-checked="true"></aside>\n<ul aria-expanded="true"></ul>\n<details aria-expanded="true"></details>\n<dialog aria-expanded="true"></dialog>\n<aside aria-expanded="true"></aside>\n<article aria-expanded="true"></article>\n<li aria-expanded="true"></li>\n<nav aria-expanded="true"></nav>\n<ol aria-expanded="true"></ol>\n<output aria-expanded="true"></output>\n<tbody aria-expanded="true"></tbody>\n<tfoot aria-expanded="true"></tfoot>\n<thead aria-expanded="true"></thead>\n<input type="radio" aria-selected="true" />\n<menu type="toolbar" aria-expanded="true"></menu>\n',
    },
    {
        rule: "a11y/useAriaPropsSupportedByRole",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<div></div>\n<div id="main"></div>\n<div role=""></div>\n<a href="#" aria-expanded="true"></a>\n<a href="#" aria-atomic="true"></a>\n<a href="#" aria-busy="true"></a>\n<a href="#" aria-controls=""></a>\n<a href="#" aria-current=""></a>\n<a href="#" aria-describedby=""></a>\n<a href="#" aria-disabled="true"></a>\n<a href="#" aria-dropeffect=""></a>\n<a href="#" aria-flowto=""></a>\n<a href="#" aria-haspopup="true"></a>\n<a href="#" aria-grabbed="true"></a>\n<a href="#" aria-hidden="true"></a>\n<a href="#" aria-label=""></a>\n<a href="#" aria-labelledby=""></a>\n<a href="#" aria-live="polite"></a>\n<a href="#" aria-owns=""></a>\n<a href="#" aria-relevant="true"></a>\n<area href="#" aria-expanded="true" />\n<area href="#" aria-atomic="true" />\n<area href="#" aria-busy="true" />\n<area href="#" aria-controls="" />\n<area href="#" aria-describedby="" />\n<area href="#" aria-disabled="true" />\n<area href="#" aria-dropeffect="" />\n<area href="#" aria-flowto="" />\n<area href="#" aria-grabbed="true" />\n<area href="#" aria-hidden="true" />\n<area href="#" aria-haspopup="true" />\n<area href="#" aria-label="" />\n<area href="#" aria-labelledby="" />\n<area href="#" aria-live="polite" />\n<area href="#" aria-owns="" />\n<area href="#" aria-relevant="true" />\n<link href="#" aria-expanded="true" />\n<link href="#" aria-atomic="true" />\n<link href="#" aria-busy="true" />\n<link href="#" aria-controls="" />\n<link href="#" aria-describedby="" />\n<link href="#" aria-disabled="true" />\n<link href="#" aria-dropeffect="" />\n<link href="#" aria-flowto="" />\n<link href="#" aria-grabbed="true" />\n<link href="#" aria-hidden="true" />\n<link href="#" aria-haspopup="true" />\n<link href="#" aria-label="" />\n<link href="#" aria-labelledby="" />\n<link href="#" aria-live="polite" />\n<link href="#" aria-owns="" />\n<link href="#" aria-relevant="true" />\n<img alt="foobar" aria-busy="true" />\n<button role="tab" aria-selected="true"></button>\n<menu type="toolbar" aria-atomic="true"></menu>\n<menu type="toolbar" aria-busy="true"></menu>\n<menu type="toolbar" aria-controls=""></menu>\n<menu type="toolbar" aria-describedby=""></menu>\n<menu type="toolbar" aria-disabled="true"></menu>\n<menu type="toolbar" aria-dropeffect=""></menu>\n<menu type="toolbar" aria-flowto=""></menu>\n<menu type="toolbar" aria-grabbed="true"></menu>\n<menu type="toolbar" aria-hidden="true"></menu>\n<menu type="toolbar" aria-label=""></menu>\n<menu type="toolbar" aria-labelledby=""></menu>\n<menu type="toolbar" aria-live="polite"></menu>\n<menu type="toolbar" aria-owns=""></menu>\n<menu type="toolbar" aria-relevant="true"></menu>\n<menuitem type="command" aria-atomic="true">\n</menuitem>\n<menuitem type="checkbox" aria-checked="true">\n</menuitem>\n<menuitem type="radio" aria-checked="true">\n</menuitem>\n<input type="button" aria-expanded="true" />\n<input type="checkbox" aria-checked="true" />\n<input type="radio" aria-checked="true" />\n<input type="range" aria-valuemax="0" />\n<input type="email" aria-disabled="true" />\n<input type="password" aria-disabled="true" />\n<input type="search" aria-disabled="true" />\n<input type="tel" aria-disabled="true" />\n<input type="url" aria-disabled="true" />\n<input aria-disabled="true" />\n<button aria-pressed="true"></button>\n<form aria-hidden="true"></form>\n<meter aria-atomic="true"></meter>\n<progress aria-atomic="true"></progress>\n<textarea aria-hidden="true"></textarea>\n<select aria-expanded="true"></select>\n<div role="heading" aria-level></div>\n<div role="heading" aria-level="1"></div>\n',
    },
    {
        rule: "a11y/useButtonType",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<button>Do something</button>\n<button type="incorrectType">Do something</button>\n<button type>Do something</button>\n<button type="">Do something</button>\n<button />\n<button type="incorrectType" />\n<button type />\n<button type="" />\n',
    },
    {
        rule: "a11y/useButtonType",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<button type="button">Do something</button>\n<button type="submit">Do something</button>\n<button type="reset">Do something</button>\n<button type="button" />\n<button type="submit" />\n<button type="reset" />\n<BUTTON type="button">Do something</BUTTON>\n<Button type="reset" />\n',
    },
    {
        rule: "a11y/useFocusableInteractive",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<div>\n\t<div role="button"></div>\n\t<div role="tab"></div>\n</div>\n',
    },
    {
        rule: "a11y/useFocusableInteractive",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<div>\n\t<div role="button" tabindex="0"></div>\n\n\t<div role="menu">\n\t\t<div role="menuitem" tabindex="0">\n\t\t\tOpen\n\t\t</div>\n\t\t<div role="menuitem" tabindex="-1">\n\t\t\tSave\n\t\t</div>\n\t\t<div role="menuitem" tabindex="-1">\n\t\t\tClose\n\t\t</div>\n\t</div>\n\t<button></button>\n\t<div role="h1"></div>\n\t<div role="separator"></div>\n\t<div role="separator" tabindex="0"></div>\n</div>\n',
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.html",
        source: '<!-- Empty heading -->\n<h1></h1>\n\n<!-- Whitespace-only heading -->\n<h2>   </h2>\n\n<!-- Heading with aria-hidden (hides entire heading from screen readers) -->\n<h1 aria-hidden="true">invisible content</h1>\n\n<!-- Heading with only aria-hidden children -->\n<h1><span aria-hidden="true">hidden</span></h1>\n\n<!-- All heading levels empty -->\n<h3></h3>\n<h4></h4>\n<h5></h5>\n<h6></h6>\n\n<!-- Heading with aria-hidden and aria-label (aria-hidden takes priority) -->\n<h1 aria-label="Screen reader content" aria-hidden="true">invisible content</h1>\n\n<!-- Self-closing heading (void-style, no content) -->\n<h1 />\n\n<!-- PascalCase in HTML is case-insensitive, not a custom component -->\n<h1><Span></Span></h1>\n',
    },
    {
        rule: "a11y/useHeadingContent",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<!-- Heading with text content -->\n<h1>heading</h1>\n\n<!-- All heading levels with content -->\n<h2>Sub heading</h2>\n<h3>Sub sub heading</h3>\n<h4>Sub sub sub heading</h4>\n<h5>Sub sub sub sub heading</h5>\n<h6>Sub sub sub sub sub heading</h6>\n\n<!-- Heading with nested visible content -->\n<h1><span>visible content</span></h1>\n\n<!-- Heading with aria-hidden child AND visible text -->\n<h1><span aria-hidden="true">hidden</span> visible content</h1>\n\n<!-- Heading with accessible name via aria-label -->\n<h1 aria-label="Screen reader content"></h1>\n\n<!-- Heading with accessible name via aria-labelledby -->\n<h1 aria-labelledby="heading-label"></h1>\n\n<!-- Heading with accessible name via title -->\n<h1 title="Heading title"></h1>\n\n<!-- Heading with img alt text -->\n<h1><img alt="Logo" /></h1>\n\n<!-- Case-insensitive img in HTML: IMG and Img are the native element -->\n<h1><IMG alt="Logo" /></h1>\n<h1><Img alt="Logo" /></h1>\n',
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<html />\n<html></html>\n<html lang></html>\n<html lang=""></html>\n',
    },
    {
        rule: "a11y/useHtmlLang",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<html lang="en"></html>\n',
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<iframe />\n<iframe></iframe>\n<iframe title></iframe>\n<iframe title=""></iframe>\n<IFRAME></IFRAME>\n',
    },
    {
        rule: "a11y/useIframeTitle",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<iframe title="This is a unique title"></iframe>\n<Iframe title="title"></Iframe>\n',
    },
    {
        rule: "a11y/useKeyWithClickEvents",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n\n<!-- div with onclick but no keyboard handler -->\n<div onclick="handleClick()"></div>\n<div onclick="handleClick()">content</div>\n\n<!-- span with onclick but no keyboard handler -->\n<span onclick="handleClick()">text</span>\n\n<!-- section with onclick but no keyboard handler -->\n<section onclick="handleClick()">content</section>\n\n<!-- main with onclick but no keyboard handler -->\n<main onclick="handleClick()">content</main>\n\n<!-- article with onclick but no keyboard handler -->\n<article onclick="handleClick()">content</article>\n\n<!-- header with onclick but no keyboard handler -->\n<header onclick="handleClick()">content</header>\n\n<!-- footer with onclick but no keyboard handler -->\n<footer onclick="handleClick()">content</footer>\n\n<!-- aria-hidden="false" should still flag -->\n<div onclick="handleClick()" aria-hidden="false">content</div>\n\n<!-- <a> without href is NOT interactive — should flag -->\n<a onclick="handleClick()">bare link</a>\n',
    },
    {
        rule: "a11y/useKeyWithClickEvents",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n\n<!-- onclick with keyboard handlers -->\n<div onclick="handleClick()" onkeydown="handleKeyDown()"></div>\n<div onclick="handleClick()" onkeyup="handleKeyUp()"></div>\n<div onclick="handleClick()" onkeypress="handleKeyPress()"></div>\n<div onclick="handleClick()" onkeydown="handleKeyDown()" onkeyup="handleKeyUp()"></div>\n\n<!-- inherently keyboard-accessible elements -->\n<button onclick="handleClick()">Submit</button>\n<input onclick="handleClick()" />\n<select onclick="handleClick()">\n\t<option>A</option>\n</select>\n<textarea onclick="handleClick()"></textarea>\n<a onclick="handleClick()" href="https://example.com">Link</a>\n<option onclick="handleClick()">Option</option>\n\n<!-- hidden from screen reader -->\n<div onclick="handleClick()" aria-hidden="true">content</div>\n\n<!-- presentation role -->\n<div onclick="handleClick()" role="presentation">content</div>\n<div onclick="handleClick()" role="none">content</div>\n\n<!-- no onclick at all -->\n<div onkeydown="handleKeyDown()">content</div>\n<span>just text</span>\n\n<!-- Case insensitive attribute matching -->\n<div ONCLICK="handleClick()" ONKEYDOWN="handleKeyDown()"></div>\n',
    },
    {
        rule: "a11y/useKeyWithMouseEvents",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n\n<!-- onmouseover without onfocus -->\n<div onmouseover="handleMouseOver()"></div>\n\n<!-- onmouseout without onblur -->\n<div onmouseout="handleMouseOut()"></div>\n\n<!-- onmouseover without onfocus (has onblur but not onfocus) -->\n<div onmouseover="handleMouseOver()" onblur="handleBlur()"></div>\n\n<!-- onmouseout without onblur (has onfocus but not onblur) -->\n<div onmouseout="handleMouseOut()" onfocus="handleFocus()"></div>\n\n<!-- case insensitive - still invalid -->\n<div ONMOUSEOVER="handleMouseOver()"></div>\n<div OnMouseOut="handleMouseOut()"></div>\n<div onMouseOver="handleMouseOver()"></div>\n\n<!-- self-closing elements without keyboard pair -->\n<input onmouseover="handleMouseOver()" />\n<input onmouseout="handleMouseOut()" />\n\n<!-- different element types -->\n<a onmouseover="handleMouseOver()">link</a>\n<button onmouseout="handleMouseOut()">button</button>\n<span onmouseover="handleMouseOver()">text</span>\n\n<!-- with non-opening element (opening tag, closing tag) -->\n<div onmouseover="handleMouseOver()">content</div>\n<div onmouseout="handleMouseOut()">content</div>\n\n<!-- empty mouse event value but no keyboard pair -->\n<div onmouseover=""></div>\n<div onmouseout=""></div>\n',
    },
    {
        rule: "a11y/useKeyWithMouseEvents",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n\n<!-- no mouse events at all -->\n<div></div>\n<div onclick="handleClick()"></div>\n<span>some text</span>\n\n<!-- only keyboard events, no mouse events -->\n<div onfocus="handleFocus()"></div>\n<div onblur="handleBlur()"></div>\n\n<!-- onmouseover paired with onfocus -->\n<div onmouseover="handleMouseOver()" onfocus="handleFocus()"></div>\n\n<!-- onmouseout paired with onblur -->\n<div onmouseout="handleMouseOut()" onblur="handleBlur()"></div>\n\n<!-- both mouse events with both keyboard events -->\n<div onmouseover="handleMouseOver()" onfocus="handleFocus()" onmouseout="handleMouseOut()" onblur="handleBlur()"></div>\n\n<!-- case insensitive attribute matching -->\n<div ONMOUSEOVER="handleMouseOver()" ONFOCUS="handleFocus()"></div>\n<div OnMouseOut="handleMouseOut()" OnBlur="handleBlur()"></div>\n<div onMouseOver="handleMouseOver()" onFocus="handleFocus()"></div>\n\n<!-- self-closing elements -->\n<input onmouseover="handleMouseOver()" onfocus="handleFocus()" />\n<input onmouseout="handleMouseOut()" onblur="handleBlur()" />\n\n<!-- different element types -->\n<a onmouseover="handleMouseOver()" onfocus="handleFocus()">link</a>\n<button onmouseout="handleMouseOut()" onblur="handleBlur()">button</button>\n<span onmouseover="handleMouseOver()" onfocus="handleFocus()">text</span>\n\n<!-- empty attribute values are still considered present -->\n<div onmouseover="" onfocus=""></div>\n<div onmouseout="" onblur=""></div>\n',
    },
    {
        rule: "a11y/useMediaCaption",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<video src="video.mp4"></video>\n<audio src="audio.mp3"></audio>\n<video>\n    <source src="video.webm" type="video/webm" />\n</video>\n<audio>\n    <source src="audio.ogg" type="audio/ogg" />\n</audio>\n<!-- track without kind="captions" -->\n<video>\n    <track kind="subtitles" src="subtitles.vtt" />\n</video>\n<!-- track with missing kind attribute -->\n<video>\n    <track src="captions.vtt" />\n</video>\n<!-- track with empty kind attribute -->\n<video>\n    <track kind="" src="captions.vtt" />\n</video>\n<!-- muted audio still requires captions -->\n<audio muted src="audio.mp3"></audio>\n',
    },
    {
        rule: "a11y/useMediaCaption",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<video src="video.mp4">\n    <track kind="captions" src="captions.vtt" />\n</video>\n<audio src="audio.mp3">\n    <track kind="captions" src="captions.vtt" />\n</audio>\n<!-- muted videos don\'t need captions -->\n<video muted src="video.mp4"></video>\n<video muted>\n    <source src="video.webm" type="video/webm" />\n</video>\n<!-- case insensitive kind check -->\n<video>\n    <track kind="Captions" src="captions.vtt" />\n</video>\n',
    },
    {
        rule: "a11y/useSemanticElements",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<div role="checkbox"></div>\n<div role="radio"></div>\n<div role="heading"></div>\n<div role="separator"></div>\n<div role="button"></div>\n<div role="article"></div>\n<div role="cell"></div>\n<div role="columnheader"></div>\n<div role="figure"></div>\n<div role="form"></div>\n<div role="grid"></div>\n<div role="gridcell"></div>\n<div role="group"></div>\n<div role="link"></div>\n<div role="list"></div>\n<div role="listitem"></div>\n<div role="navigation"></div>\n<div role="row"></div>\n<div role="rowgroup"></div>\n<div role="rowheader"></div>\n<div role="search"></div>\n<div role="searchbox"></div>\n<div role="table"></div>\n<div role="term"></div>\n<div role="textbox"></div>\n<div role="generic"></div>\n<div role="caption"></div>\n<div role="main"></div>\n<div role="time"></div>\n<div role="paragraph"></div>\n<div role="complementary"></div>\n<div role="blockquote"></div>\n<div role="contentinfo"></div>\n<div role="region"></div>\n<div role="checkbox" />\n<div role="separator" />\n\n<!-- Constrained elements: tag matches but required attributes are missing -->\n<input role="checkbox" />\n<input role="radio" />\n<input role="searchbox" />\n<input role="textbox" />\n<th role="columnheader"></th>\n<th role="rowheader"></th>\n',
    },
    {
        rule: "a11y/useSemanticElements",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<div></div>\n<header>header</header>\n<img alt="" src="image.jpg" />\n\n<div aria-label="foo">hello world</div>\n\n<svg role="img" aria-label="Description of your SVG image"></svg>\n<div role="img" aria-label="Description of the overall image">\n  <img src="graphic1.png" alt="" />\n  <img src="graphic2.png" />\n</div>\n\n<div role="alert"></div>\n<div role="alertdialog"></div>\n\n<div role="combobox"></div>\n<div role="listbox"></div>\n<div role="option"></div>\n\n<div role="status"></div>\n\n<!-- Semantic elements with a matching role should not be flagged -->\n<nav role="navigation"></nav>\n<footer role="contentinfo"></footer>\n<aside role="complementary"></aside>\n<article role="article"></article>\n<button role="button"></button>\n<form role="form"></form>\n<main role="main"></main>\n<table role="table"></table>\n<hr role="separator" />\n\n<!-- Constrained elements: tag + matching attributes should not be flagged -->\n<input role="checkbox" type="checkbox" />\n<input role="radio" type="radio" />\n<input role="searchbox" type="search" />\n<input role="textbox" type="text" />\n<th role="columnheader" scope="col"></th>\n<th role="rowheader" scope="row"></th>\n',
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<a href="javascript:void(0)">invalid</a>\n<a href>invalid</a>\n<a onclick="">invalid</a>\n<a>invalid</a>\n',
    },
    {
        rule: "a11y/useValidAnchor",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<a href="#id">ok</a>\n<a href="https://example.com">ok</a>\n',
    },
    {
        rule: "a11y/useValidAriaProps",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<input type="text" aria-labell="" />\n<div aria-lorem="foobar"></div>\n<div aria-bloop="blop"></div>\n<span aria-foo="bar"></span>\n<div ARIA-LOREM="test"></div>\n<div ArIa-BlOoP="test"></div>\n',
    },
    {
        rule: "a11y/useValidAriaProps",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<input type="text" aria-label="Name" />\n<div aria-hidden="true"></div>\n<div aria-live="polite"></div>\n<button aria-pressed="false"></button>\n<input aria-required="true" />\n<div role="alert" aria-atomic="true"></div>\n<div ARIA-HIDDEN="true"></div>\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.html",
        options: { allowInvalidRoles: ["datepicker"] },
        source: '<!-- should not generate diagnostics -->\n<div role="datepicker"></div>\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<div role="range"></div>\n<div role="datepicker"></div>\n<div role=""></div>\n<div role="datepicker" />\n<div role="unknown-invalid-role" />\n<div role="tabpanel row foobar"></div>\n<div role="doc-endnotes range"></div>\n',
    },
    {
        rule: "a11y/useValidAriaRole",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<div role="button"></div>\n<div role="switch" />\n<div role></div>\n<div></div>\n<div baz />\n<div role="button" />\n<div role="switch row" />\n<div />\n<div role="tabpanel row" />\n',
    },
    {
        rule: "a11y/useValidAriaValues",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n\n<!-- invalid boolean value for aria-checked -->\n<span aria-checked="test">some text</span>\n\n<!-- empty string for aria-labelledby (IdReferenceList requires non-empty) -->\n<span aria-labelledby="">some text</span>\n\n<!-- invalid number for aria-valuemax -->\n<span aria-valuemax="hey">some text</span>\n\n<!-- invalid token for aria-orientation -->\n<span aria-orientation="hey">some text</span>\n\n<!-- invalid boolean for aria-hidden -->\n<div aria-hidden="yes">content</div>\n\n<!-- invalid tristate for aria-checked -->\n<div aria-checked="invalid">content</div>\n\n<!-- case insensitive attribute name — still invalid value -->\n<div ARIA-HIDDEN="yes">content</div>\n\n<!-- valueless attribute on non-boolean type — should flag (e.g. aria-orientation has no "true" token) -->\n<span aria-orientation>some text</span>\n',
    },
    {
        rule: "a11y/useValidAriaValues",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n\n<!-- valid boolean values -->\n<div aria-hidden="true">content</div>\n<div aria-hidden="false">content</div>\n\n<!-- valid tristate values -->\n<span aria-checked="true">some text</span>\n<span aria-checked="false">some text</span>\n<span aria-checked="mixed">some text</span>\n\n<!-- valid token values -->\n<span aria-orientation="horizontal">some text</span>\n<span aria-orientation="vertical">some text</span>\n\n<!-- valid IdReferenceList -->\n<span aria-labelledby="fooId barId">some text</span>\n\n<!-- valid number -->\n<span aria-valuemax="100">some text</span>\n<span aria-valuemin="0">some text</span>\n\n<!-- valid integer -->\n<span aria-level="2">some text</span>\n\n<!-- case insensitive attribute name — valid value -->\n<div ARIA-HIDDEN="true">content</div>\n<div Aria-Checked="true">content</div>\n\n<!-- valueless boolean attributes (equivalent to "true" per HTML spec) -->\n<div aria-hidden>content</div>\n<span aria-checked>some text</span>\n',
    },
    {
        rule: "a11y/useValidAutocomplete",
        file: "a.html",
        options: { inputComponents: ["Foo", "Bar", "Input"] },
        source: '<!-- should generate diagnostics -->\n<input type="text" autocomplete="foo" />\n<input type="text" autocomplete="name invalid" />\n<input type="text" autocomplete="invalid name" />\n<input type="text" autocomplete="home url" />\n',
    },
    {
        rule: "a11y/useValidAutocomplete",
        file: "a.html",
        options: { inputComponents: [] },
        source: '<!-- should not generate diagnostics -->\n<input type="text" />\n<input type="text" autocomplete="name" />\n<input type="text" autocomplete="" />\n<input type="text" autocomplete="off" />\n<input type="text" autocomplete="on" />\n<input type="text" autocomplete="billing family-name" />\n<input type="text" autocomplete="section-blue shipping street-address" />\n<input type="text" autocomplete="section-somewhere shipping work email" />\n<input type="text" autocomplete />\n',
    },
    {
        rule: "a11y/useValidLang",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<html lang="lorem"></html>\n<HTML lang="lorem"></HTML>\n<Html lang="lorem"></Html>\n<html lang="en-babab"></html>\n<html lang="en-GB-something"></html>\n<html lang="zh-Xxxx"></html>\n<html lang="zh-Hans-ZZ"></html>\n<html lang="en-US-GB-Extra"></html>\n',
    },
    {
        rule: "a11y/useValidLang",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<html lang="en-US"></html>\n<html lang="en"></html>\n<html lang="nb"></html>\n<html lang="nn"></html>\n<html lang="zh-Hant"></html>\n<html lang="zh-Hans-CN"></html>\n',
    },
    {
        rule: "correctness/noDuplicateAttributes",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n\n<div foo="a" foo="b"></div>\n\n<div Foo Foo></div>\n\n<!-- case-sensitive: these should NOT be considered duplicates -->\n<div foo Foo></div>\n\n<div class class></div>\n<div style style></div>\n\n',
    },
    {
        rule: "correctness/noDuplicateAttributes",
        file: "a.html",
        source: "<!-- should not generate diagnostics -->\n\n<div foo bar></div>\n\n<div class></div>\n<div style></div>\n",
    },
    {
        rule: "correctness/noRestrictedElements",
        file: "a.html",
        options: {
            elements: {
                marquee: "Use CSS animations instead.",
                button: "Use the Button component instead.",
                foreignObject: "Avoid embedding HTML inside SVG.",
                "my-widget": "Use the new widget instead.",
                RouterLink: "Use NuxtLink instead.",
                "Ui.Dialog": "Use the Modal component instead.",
            },
        },
        source: '<!-- should generate diagnostics -->\n<marquee>Breaking news</marquee>\n<MARQUEE>Shouting news</MARQUEE>\n<button type="button">Click</button>\n<Button type="button" />\n<my-widget></my-widget>\n<svg><foreignObject></foreignObject></svg>\n<svg><foreignobject /></svg>\n<div><marquee /></div>\n',
    },
    {
        rule: "correctness/noRestrictedElements",
        file: "a.html",
        options: {
            elements: {
                marquee: "Use CSS animations instead.",
                button: "Use the Button component instead.",
                foreignObject: "Avoid embedding HTML inside SVG.",
                "my-widget": "Use the new widget instead.",
                RouterLink: "Use NuxtLink instead.",
                "Ui.Dialog": "Use the Modal component instead.",
            },
        },
        source: '<!-- should not generate diagnostics -->\n<p>Breaking news</p>\n<input type="button" />\n<my-widget-v2></my-widget-v2>\n<svg><circle r="1" /></svg>\n',
    },
    {
        rule: "correctness/noRestrictedElements",
        file: "a.html",
        source: "<!-- should not generate diagnostics -->\n<marquee>Breaking news</marquee>\n<button>Click</button>\n",
    },
    {
        rule: "nursery/noInvalidFileInputAccept",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<input type="file" accept>\n<input type="file" accept="">\n<input type="file" accept="TEXT/*">\n<input type="file" accept="*/plain">\n<input type="file" accept="image/png,">\n<input type="file" accept="file name">\n<input type="file" accept="image/jpg">\n<input type="file" accept="image/svg">\n<input type="file" accept="png">\n<input type=file accept=png>\n<input type="file" accept=".PNG">\n<input type="file" accept="IMAGE/PNG,.PNG, image/png">\n<input type="file" accept="image/png,.png">\n<input type="file" accept="image/png; charset=utf-8">\n<input type=file accept=png,jpeg>\n',
    },
    {
        rule: "nursery/noInvalidFileInputAccept",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<input type="file" accept="image/png">\n<input type="file" accept=".png">\n<input type="file" accept="image/png, .png">\n<input type="file" accept=".tar.gz">\n<input type="file" accept="audio/*, video/*, image/*">\n<input type="FILE" accept="image/png">\n<input type=file accept=image/png>\n<input accept="image/png">\n<input type="text" accept="image/png">\n<file-input type="file" accept="image/jpg"></file-input>\n<input type=file accept="image&#x2F;png">\n<input type="f&#105;le" accept="image/jpg">\n<input type="text" type="file" accept="image/jpg">\n<input type="file" accept="image/jpeg" accept="image/jpg">\n<input type="file" accept="image/jpg" accept="image/jpeg">\n<input type="file" type="text" accept="image/jpg">\n',
    },
    {
        rule: "nursery/noMisplacedListElements",
        file: "a.html",
        source: "<!-- should generate diagnostics -->\n<div><li>Item in a div</li></div>\n<ul><div><li>Indirect child</li></div></ul>\n<ol><section><li>Indirect child</li></section></ol>\n<menu><div><li>Indirect child</li></div></menu>\n<dl><li>Not a description list item</li></dl>\n<div><Li>Mixed case item</Li></div>\n<div><li /></div>\n<custom-list><li>Custom element parent</li></custom-list>\n<template><div><li>Item in a div</li></div></template>\n<div><slot><li>Slot fallback item</li></slot></div>\n",
    },
    {
        rule: "nursery/noMisplacedListElements",
        file: "a.html",
        source: "<!-- should not generate diagnostics -->\n<ul><li>First</li><li>Second</li></ul>\n<ol><li>First</li><li>Second</li></ol>\n<menu><li>Action</li></menu>\n<UL><LI>Uppercase</LI></UL>\n<Ol><Li>Mixed case</Li></Ol>\n<MENU><li>Mixed case container</li></MENU>\n<ul>\n    <li>Outer item\n        <ol><li>Nested item</li></ol>\n    </li>\n</ul>\n<ul><!-- An item follows. --><li>Item</li></ul>\n<ul><li /></ul>\n<ol><li /></ol>\n<menu><li /></menu>\n<div>No list items</div>\n<list-item>Custom element</list-item>\n<li>Root item</li>\n<LI>Uppercase root item</LI>\n<li />\n<template><li>Template item</li></template>\n<ul><template><li>Template item</li></template></ul>\n<ol><template><template><li>Nested template item</li></template></template></ol>\n<div><template><li>Template item</li></template></div>\n",
    },
    {
        rule: "nursery/noNonScalableViewport",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<meta name="viewport" content="width=device-width, user-scalable=no">\n<meta NAME="VIEWPORT" CONTENT="user-scalable = no, initial-scale=1" />\n<meta name="viewport" content="USER-SCALABLE=NO" />\n',
    },
    {
        rule: "nursery/noNonScalableViewport",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<meta name="viewport" content="width=device-width, user-scalable=yes">\n<meta name="viewport" content="width=device-width" />\n<meta name="viewport" content="user-scalable=nope" />\n<meta name="viewport" content="not-user-scalable=no" />\n<meta name="viewport" content="user-scalable" />\n<meta name="other" content="user-scalable=no" />\n<meta content="user-scalable=no" />\n<div name="viewport" content="user-scalable=no"></div>\n',
    },
    {
        rule: "nursery/noObsoleteAttributes",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<a charset="UTF-8" href="/page">Link</a>\n<link charset="UTF-8" rel="stylesheet" href="/style.css">\n<script charset="UTF-8" src="/script.js"></script>\n<a name="anchor">Link</a>\n<img name="photo" src="/photo.jpg" alt="">\n<option name="first">First</option>\n<table align="center"></table>\n<div align="left">Content</div>\n<h1 align="center">Title</h1>\n<body bgcolor="#ffffff" text="#000000" link="blue"></body>\n<table bgcolor="#cccccc" border="1"></table>\n<img src="/photo.jpg" alt="" border="0">\n<table width="100%" height="200" cellpadding="5" cellspacing="0"></table>\n<iframe src="/page" frameborder="0" scrolling="no"></iframe>\n<html manifest="app.appcache"></html>\n<form accept="image/*"></form>\n<div contextmenu="menu">Content</div>\n<span dropzone="copy">Drop here</span>\n<custom-element onshow="show()"></custom-element>\n<area href="/page" hreflang="en" alt="Page">\n<area nohref alt="Nothing">\n<li type="square">Item</li>\n<ul type="disc"></ul>\n<menu type="context"></menu>\n<style type="text/css">p { color: red; }</style>\n<script language="javascript"></script>\n<script for="window" event="onload"></script>\n<td nowrap abbr="Short" valign="top" axis="group">Cell</td>\n<br clear="all">\n<hr noshade size="2" color="red" width="50%">\n<object classid="clsid:1234" codebase="/plugin" standby="Loading"></object>\n<meta name="keywords" scheme="ISBN" content="0000">\n<img src="/photo.jpg" alt="" longdesc="/description.html" lowsrc="/small.jpg">\n<input type="image" src="/map.png" alt="Map" ismap usemap="#map">\n<a href="/page" rev="made" urn="urn:example" methods="get" shape="rect" coords="0,0,10,10">Link</a>\n<table summary="Results" frame="box" rules="all" datapagesize="10"></table>\n<div datasrc="#data" datafld="name" dataformatas="text"></div>\n<pre width="80">Text</pre>\n<head profile="https://example.com/profile"></head>\n<html version="-//W3C//DTD HTML 4.01//EN"></html>\n<link target="_blank" href="/page">\n<input type="text" hspace="10" vspace="10">\n<table background="/bg.png" bordercolor="red"></table>\n<tr char="." charoff="2"></tr>\n<dl compact></dl>\n<object archive="/a.jar" code="Applet.class" codetype="application/java" declare typemustmatch></object>\n<body alink="red" vlink="purple" leftmargin="0" topmargin="0" rightmargin="0" bottommargin="0" marginheight="0" marginwidth="0"></body>\n<iframe src="/page" allowtransparency="true" framespacing="0"></iframe>\n<menu label="Actions"></menu>\n<td height="20">Cell</td>\n<td scope="row">Cell</td>\n<svg contextmenu="menu"></svg>\n<svg contextmenu="menu" />\n',
    },
    {
        rule: "nursery/noObsoleteAttributes",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<TABLE BGCOLOR="#ffffff"></TABLE>\n<Img src="/photo.jpg" alt="" Border="0">\n<div ALIGN="center">Content</div>\n',
    },
    {
        rule: "nursery/noObsoleteAttributes",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<svg>\n\t<foreignObject>\n\t\t<table bgcolor="#ffffff"></table>\n\t\t<style type="text/css">p { color: red; }</style>\n\t</foreignObject>\n</svg>\n',
    },
    {
        rule: "nursery/noObsoleteAttributes",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<html lang="en">\n<head>\n<link rel="stylesheet" href="/style.css">\n<meta name="viewport" content="width=device-width">\n<script src="/script.js"></script>\n<script type="module" src="/module.js"></script>\n<style>p { color: red; }</style>\n</head>\n<body style="background-color: #ffffff">\n<a id="anchor" href="/page" rel="author">Link</a>\n<img id="photo" src="/photo.jpg" alt="" width="100" height="100">\n<input name="email" type="email" accept="image/*">\n<button name="submit" type="submit">Submit</button>\n<table style="width: 100%">\n\t<caption>Results</caption>\n\t<tr>\n\t\t<th scope="col" abbr="Name">Name</th>\n\t</tr>\n\t<tr>\n\t\t<td>Value</td>\n\t</tr>\n</table>\n<iframe src="/page" style="border: 0" width="300" height="200"></iframe>\n<ol type="a"></ol>\n<label for="email">Email</label>\n<output for="email"></output>\n<map name="map">\n\t<area href="/page" shape="rect" coords="0,0,10,10" alt="Page">\n</map>\n<img src="/map.png" alt="Map" usemap="#map">\n<object data="/movie.swf" type="application/x-shockwave-flash" width="100" height="100"></object>\n<canvas width="100" height="100"></canvas>\n<svg width="100" height="100">\n\t<style type="text/css">circle { fill: red; }</style>\n\t<a href="/page"><text x="0" y="10">Link</text></a>\n\t<foreignObject dropzone="copy" />\n\t<foreignObject dropzone="copy"><p>Text</p></foreignObject>\n</svg>\n</body>\n</html>\n',
    },
    {
        rule: "nursery/noObsoleteTags",
        file: "a.html",
        source: "<!-- should generate diagnostics -->\n<acronym></acronym>\n<applet></applet>\n<basefont></basefont>\n<bgsound></bgsound>\n<big></big>\n<blink></blink>\n<center></center>\n<dir></dir>\n<font></font>\n<frame></frame>\n<frameset></frameset>\n<isindex></isindex>\n<keygen></keygen>\n<listing></listing>\n<marquee></marquee>\n<menuitem></menuitem>\n<multicol></multicol>\n<nextid></nextid>\n<nobr></nobr>\n<noembed></noembed>\n<noframes></noframes>\n<plaintext></plaintext>\n<rb></rb>\n<rtc></rtc>\n<spacer></spacer>\n<strike></strike>\n<tt></tt>\n<xmp></xmp>\n",
    },
    {
        rule: "nursery/noObsoleteTags",
        file: "a.html",
        source: "<!-- should generate diagnostics -->\n<FONT></FONT>\n<Center></Center>\n<aCrOnYm></aCrOnYm>\n<APPLET></APPLET>\n<ISINDEX></ISINDEX>\n<LiStInG></LiStInG>\n<MULTICOL></MULTICOL>\n<NEXTID></NEXTID>\n<SPACER></SPACER>\n",
    },
    {
        rule: "nursery/noObsoleteTags",
        file: "a.html",
        source: "<!-- should generate diagnostics -->\n<acronym />\n<applet />\n<basefont />\n<bgsound />\n<big />\n<blink />\n<center />\n<dir />\n<font />\n<frame />\n<frameset />\n<isindex />\n<keygen />\n<listing />\n<marquee />\n<menuitem />\n<multicol />\n<nextid />\n<nobr />\n<noembed />\n<noframes />\n<plaintext />\n<rb />\n<rtc />\n<spacer />\n<strike />\n<tt />\n<xmp />\n",
    },
    {
        rule: "nursery/noObsoleteTags",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<abbr title="World Wide Web">WWW</abbr>\n<div class="centered"><span class="large">Text</span></div>\n<strong>Important</strong>\n<em>Emphasis</em>\n<s>No longer accurate</s>\n<del>Deleted</del>\n<pre><code>code</code></pre>\n<ruby>漢<rt>kan</rt><rp>(</rp></ruby>\n<iframe title="Content"></iframe>\n<object data="file.pdf"></object>\n<custom-font></custom-font>\n<font-face></font-face>\n<applet-widget></applet-widget>\n<unknown></unknown>\n<div title="<font>">&lt;center&gt;</div>\n<!-- <marquee>Text</marquee> -->\n',
    },
    {
        rule: "nursery/noUnsafeIframeSandbox",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<iframe sandbox="allow-scripts allow-same-origin"></iframe>\n<iframe sandbox="allow-downloads allow-scripts allow-forms allow-same-origin"></iframe>\n',
    },
    {
        rule: "nursery/noUnsafeIframeSandbox",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<a sandbox="allow-scripts allow-same-origin"></a>\n<iframe sandbox=""></iframe>\n<iframe sandbox="allow-downloads"></iframe>\n<iframe sandbox="allow-scripts"></iframe>\n<iframe sandbox="allow-same-origin"></iframe>\n<iframe sandbox="allow-downloads allow-scripts"></iframe>\n<iframe sandbox="allow-downloads allow-same-origin"></iframe>\n<iframe sandbox="allow-downloads allow-scripts allow-forms"></iframe>\n',
    },
    {
        rule: "nursery/useConsistentUnicodeBom",
        file: "a.html",
        options: { bom: "always" },
        source: "<!-- should generate diagnostics -->\n<div>text</div>\n",
    },
    {
        rule: "nursery/useConsistentUnicodeBom",
        file: "a.html",
        source: "﻿<!-- should generate diagnostics -->\n<div>text</div>\n",
    },
    {
        rule: "nursery/useControlLabel",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n\n<button></button>\n\n<button>   </button>\n\n<menuitem></menuitem>\n\n<!-- `aria-hidden="false"` is still exposed — a label is still required. -->\n<button aria-hidden="false"></button>\n\n<!-- An empty or whitespace-only labeling attribute is not a real label. -->\n<button aria-label=""></button>\n<button aria-label="   "></button>\n<button aria-labelledby=""></button>\n<button title=""></button>\n\n<!-- A valueless or empty `aria-hidden` leaves the control exposed. -->\n<button aria-hidden></button>\n<button aria-hidden=""></button>\n\n<!-- A child with only whitespace supplies no accessible name. -->\n<button><span>   </span></button>\n\n<!-- A comment supplies no accessible name. -->\n<button><!-- save --></button>\n\n<!-- A hidden child does not supply an accessible label. -->\n<button><span aria-hidden="true">Delete</span></button>\n\n<!-- Element names are matched case-insensitively in `.html` files. -->\n<BUTTON></BUTTON>\n\n<!-- PascalCase has no component semantics in `.html` files. -->\n<button><Icon /></button>\n<button><Icon></Icon></button>\n\n<!-- A decorative image supplies no accessible name. -->\n<button><img src="close.png" alt="" /></button>\n\n<!-- Void elements supply no accessible name. -->\n<button><br /></button>\n\n<!-- A hidden input supplies no accessible name. -->\n<button><input type="hidden" /></button>\n',
    },
    {
        rule: "nursery/useControlLabel",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n\n<button>Submit</button>\n\n<button aria-label="Close"></button>\n\n<button aria-labelledby="save-label"></button>\n<span id="save-label">Save</span>\n\n<button title="Close"></button>\n\n<button><span>Delete</span></button>\n\n<button><img src="close.png" alt="Close" /></button>\n\n<!-- A labeling attribute on a non-self-closing child supplies the accessible label. -->\n<button><span aria-label="Delete"></span></button>\n\n<!-- An icon button is named by the title or labeling attribute of its inline SVG. -->\n<button><svg><title>Save</title></svg></button>\n<button><svg aria-label="Save"></svg></button>\n\n<!-- A hidden child alongside real text still leaves the control named. -->\n<button><span aria-hidden="true"></span>Save</button>\n\n<!-- Hidden from the accessibility tree; no label needed. -->\n<button aria-hidden="true"></button>\n\n<!-- Not a control this rule checks; `area` is covered by `useAltText`. -->\n<area href="#" />\n\n<!-- Not a control at all. -->\n<div></div>\n',
    },
    {
        rule: "performance/noSyncScripts",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n<script src=""></script>\n\n<script src="" type=""></script>\n',
    },
    {
        rule: "performance/noSyncScripts",
        file: "a.html",
        source: '/* should not generate diagnostics */\n<noscript></noscript>\n\n<script></script>\n\n<script src="" async></script>\n\n<script src="" defer></script>\n\n<script src="" type="module"></script>\n',
    },
    {
        rule: "security/noScriptUrl",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n\n<a href="javascript:void(0)">Link</a>\n\n<a href="javascript:alert(\'XSS\')">Link</a>\n\n<a href=" javascript:void(0)">Link</a>\n\n<a href="JAVASCRIPT:void(0)">Link</a>\n',
    },
    {
        rule: "security/noScriptUrl",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n\n<a href="https://example.com">Link</a>\n\n<a href="/path/to/page">Link</a>\n\n<a href="#section">Link</a>\n\n<!-- Not applicable: element doesn\'t support href -->\n<span href="javascript:void(0)">Not applicable</span>\n',
    },
    {
        rule: "security/useIframeSandbox",
        file: "a.html",
        source: "<!-- should generate diagnostics -->\n<iframe></iframe>\n",
    },
    {
        rule: "security/useIframeSandbox",
        file: "a.html",
        source: '<!-- should not generate diagnostics -->\n<a></a>\n<span></span>\n<button type="button">Click me</button>\n<iframe sandbox></iframe>\n<iframe sandbox=""></iframe>\n<iframe sandbox="allow-downloads"></iframe>\n<iframe sandbox="allow-downloads allow-scripts"></iframe>\n<iframe sandbox="allow-downloads allow-scripts allow-forms"></iframe>\n',
    },
    {
        rule: "style/noExcessiveLinesPerFile",
        file: "a.html",
        options: { maxLines: 2 },
        source: "<!-- should generate diagnostics -->\n<div></div>\n<span></span>\n<p></p>\n",
    },
    {
        rule: "style/noExcessiveLinesPerFile",
        file: "a.html",
        options: { maxLines: 2, skipBlankLines: true },
        source: "<!-- should generate diagnostics -->\n<div></div>\n\n<span></span>\n<p></p>\n",
    },
    {
        rule: "style/noExcessiveLinesPerFile",
        file: "a.html",
        options: { maxLines: 3 },
        source: "<!-- should not generate diagnostics -->\n<div></div>\n<span></span>\n",
    },
    {
        rule: "style/noInlineStyles",
        file: "a.html",
        source: '<!-- should generate diagnostics -->\n\n<div style="color: red;"></div>\n\n<p style="font-size: 14px;">Hello</p>\n\n<span style="display: none;">Hidden</span>\n\n<input type="text" style="border: 1px solid black;" />\n\n<a href="#" style="text-decoration: none;">Link</a>\n',
    },
    {
        rule: "a11y/useGenericFontNames",
        file: "a.css",
        source: "a { font-family: Arial, Helvetica; }\nb { font-family: Arial, sans-serif; }\n",
    },
    {
        rule: "a11y/useGenericFontNames",
        file: "a.css",
        source: "@font-palette-values --palette {\n  font-family: Bixa;\n  override-colors: 0 red;\n}\na { font-family: Arial; }\n",
    },
    {
        rule: "complexity/noImportantStyles",
        file: "a.css",
        source: "a { color: red !important; }\n",
    },
    {
        rule: "complexity/noExcessiveSelectorClasses",
        file: "a.css",
        options: { maxClasses: 2 },
        source: ".a.b.c { color: red; }\n.a .b { color: red; }\n",
    },
    {
        rule: "correctness/noInvalidDirectionInLinearGradient",
        file: "a.css",
        source: "a { background: linear-gradient(top, #fff, #000); }\nb { background: linear-gradient(to top, #fff, #000); }\n",
    },
    {
        rule: "correctness/noInvalidGridAreas",
        file: "a.css",
        source: 'a { grid-template-areas: "a a" "b b b"; }\n',
    },
    {
        rule: "correctness/noInvalidPositionAtImportRule",
        file: "a.css",
        source: "a {}\n@import 'foo.css';\n",
    },
    {
        rule: "correctness/noMissingVarFunction",
        file: "a.css",
        source: ":root { --color: red; }\na { color: --color; }\n",
    },
    {
        rule: "correctness/noUnknownFunction",
        file: "a.css",
        source: "a { transform: unknown(1); }\n",
    },
    {
        rule: "correctness/noUnknownMediaFeatureName",
        file: "a.css",
        source: "@media screen and (unknown: 1px) {}\n",
    },
    {
        rule: "correctness/noUnknownProperty",
        file: "a.css",
        source: "a { colr: red; -webkit-foo: 1; }\n",
    },
    {
        rule: "correctness/noUnknownPseudoClass",
        file: "a.css",
        source: "a:unknown {}\na:hover {}\n",
    },
    {
        rule: "correctness/noUnknownPseudoElement",
        file: "a.css",
        source: "a::unknown {}\na::before {}\n",
    },
    {
        rule: "correctness/noUnknownTypeSelector",
        file: "a.css",
        source: "unknown {}\nx-custom {}\n",
    },
    {
        rule: "correctness/noUnknownUnit",
        file: "a.css",
        source: "a { width: 10pixels; }\n",
    },
    {
        rule: "correctness/noUnmatchableAnbSelector",
        file: "a.css",
        source: "a:nth-child(0n+0) {}\na:not(:nth-child(0)) {}\n",
    },
    {
        rule: "style/noDescendingSpecificity",
        file: "a.css",
        source: "b a {}\na {}\n",
    },
    {
        rule: "style/noHexColors",
        file: "a.css",
        source: "a { color: #fff; }\n",
    },
    {
        rule: "suspicious/noDeprecatedMediaType",
        file: "a.css",
        source: "@media tv {}\n",
    },
    {
        rule: "suspicious/noDuplicateAtImportRules",
        file: "a.css",
        source: "@import 'a.css';\n@import 'a.css';\n",
    },
    {
        rule: "suspicious/noDuplicateCustomProperties",
        file: "a.css",
        source: "a { --x: 1; --x: 2; }\n",
    },
    {
        rule: "suspicious/noDuplicateFontNames",
        file: "a.css",
        source: "a { font-family: Arial, Arial, sans-serif; }\n",
    },
    {
        rule: "suspicious/noDuplicateProperties",
        file: "a.css",
        source: "a { color: red; color: blue; }\n",
    },
    {
        rule: "suspicious/noDuplicateSelectors",
        file: "a.css",
        source: ".a {}\n.a {}\n",
    },
    {
        rule: "suspicious/noDuplicateSelectorsKeyframeBlock",
        file: "a.css",
        source: "@keyframes a { from {} from {} }\n",
    },
    {
        rule: "suspicious/noEmptyBlock",
        file: "a.css",
        source: "a {}\nb { /* comment */ }\n",
    },
    {
        rule: "suspicious/noImportantInKeyframe",
        file: "a.css",
        source: "@keyframes a { from { opacity: 0 !important; } }\n",
    },
    {
        rule: "suspicious/noShorthandPropertyOverrides",
        file: "a.css",
        source: "a { padding-left: 10px; padding: 20px; }\n",
    },
    {
        rule: "suspicious/noUnknownAtRules",
        file: "a.css",
        source: "@unknown foo;\n",
    },
    {
        rule: "suspicious/noUselessEscapeInString",
        file: "a.css",
        source: 'a { content: "\\a\\z"; }\n',
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u00a0color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2003color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u3000color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ufeffcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u200bcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u000bcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u0085color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2028color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u1680color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u202fcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u00e9color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a { color:\u00a0red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: 'a { content: "\u00a0"; }\n',
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "/* \u00a0 */\na { color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a { color: red\u00a0; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "\u00a0a { color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a { color: red; }\u00a0\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u00a0color: red;\u00a0}\nb { color: blue; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: ".x\u00a0{ }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a { margin: 1px\u00a02px; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "@media\u00a0screen { a { color: red; } }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u0080color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u0085color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u009fcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u00adcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u00b7color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u00d7color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u00f7color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u037ecolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u037fcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2000color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2009color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u200acolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u200bcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u200ccolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u200dcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u200ecolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u200fcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2010color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2027color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2028color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2029color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u202acolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u202fcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u203ecolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u203fcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2040color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u205fcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2060color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u206fcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2070color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u218fcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2190color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2bffcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2c00color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2fefcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u2ff0color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u3000color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\u3001color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ud7ffcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ue000color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\uf8ffcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\uf900color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ufdcfcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ufdd0color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ufdefcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ufdf0color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ufeffcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ufffdcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ufffecolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\uffffcolor: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ud83d\ude00color: red; }\n",
    },
    {
        rule: "suspicious/noIrregularWhitespace",
        file: "a.css",
        source: "a {\ud800\udc00color: red; }\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.css",
        source: "",
    },
    {
        rule: "nursery/noSelfNestedLayer",
        file: "a.css",
        source: "@layer a { @layer a {} }\n",
    },
    {
        rule: "nursery/noShortTimeValues",
        file: "a.css",
        options: { minimum: 50 },
        source: "a { transition: opacity 10ms; }\n",
    },
    {
        rule: "nursery/noZeroLengthUnit",
        file: "a.css",
        source: "a { margin: 0px; width: calc(0px + 1px); }\n",
    },
    {
        rule: "nursery/useConsistentLightnessNotation",
        file: "a.css",
        source: "a { color: oklch(0.5 0.1 120); }\n",
    },
    {
        rule: "nursery/useLayeredStyles",
        file: "a.css",
        source: "a {}\n@layer base { b {} }\n",
    },
    {
        rule: "nursery/useLogicalProperties",
        file: "a.css",
        source: "p { margin: 1px 2px; }\np { padding: 1px 2px 3px; }\np { inset: 1px 2px 3px 4px; }\np { margin: 1px 2px 1px 2px; }\np { margin: 1px; }\np { margin: var(--a) 2px; }\np { margin: calc(var(--a) * 2) 2px; }\np { margin: inherit 2px; }\np { margin: default 2px; }\np { margin: 1px 2px !important; }\np { border-color: red blue; scroll-margin: 1px 2px; scroll-padding: 1px 2px; border-width: 1px 2px; border-style: solid none }\np { margin: 1px 2px 3px 4px 5px; }\np { margin-block-start: 1px; margin-block-end: 2px; }\np { margin-block-end: 2px; margin-block-start: 1px; }\np { margin-block-start: 1px; color: red; margin-block-end: 1px; }\np { margin-block-start: 1px; margin: 0; margin-block-end: 1px; }\np { margin-block-start: 1px; margin-top: 0; margin-block-end: 1px; }\np { margin-block-start: 1px; margin-left: 0; margin-block-end: 1px; }\np { margin-block-start: 1px; all: unset; margin-block-end: 1px; }\np { margin-block-start: 1px; a { color: red } margin-block-end: 1px; }\np { margin-block-start: 1px; margin-block-end: 1px !important; }\np { margin-block-start: 1px; margin-block-end: 1px; margin-block-end: 2px; }\np { border-block-start: 1px solid; border-block-end: 2px solid; }\np { border-block-start: 1px solid; border-block-end: 1px solid; }\np { margin-block-start: 1px /* c */; margin-block-end: 1px; }\np { margin-block-start: var(--x); margin-block-end: 1px; }\np { margin-block-start: inherit; margin-block-end: 1px; }\np { margin-inline-start: 1px; border-inline-start-width: 2px; margin-inline-end: 1px; }\np { border-block-start-width: 1px; border-block-start: 0; border-block-end-width: 1px; }\np { MARGIN-BLOCK-START: 1px; margin-block-end: 2px; }\np { margin: 1px, 2px; }\np {\n  margin-block-start: 1px;\n  margin-block-end: 2px;\n}\np {\n  margin: 1px 2px\n}\np {\n  margin-inline-start: 1px !important;\n  color: red;\n  margin-inline-end: 1px !important;\n}\n",
    },
    {
        rule: "nursery/useLogicalProperties",
        file: "a.css",
        source: "a { margin-left: 0; float: left; }\n",
    },
    {
        rule: "nursery/useNamedLayer",
        file: "a.css",
        source: "@layer { a {} }\n",
    },
    {
        rule: "nursery/useConsistentUnicodeBom",
        file: "a.css",
        options: { bom: "always" },
        source: "a {}\n",
    },
    {
        rule: "style/noExcessiveLinesPerFile",
        file: "a.css",
        options: { maxLines: 2 },
        source: "a {\n}\nb {\n}\n",
    },
    {
        rule: "nursery/noUndeclaredCustomProperties",
        file: "a.css",
        source: "a { color: var(--missing); --here: 1; b: var(--here); }\n",
    },
    {
        rule: "nursery/noUnusedClasses",
        file: "a.css",
        source: ".a {}\n:global(.b) {}\n",
    },
    {
        rule: "suspicious/useBaseline",
        file: "a.css",
        source: "a { accent-color: red; }\na:has(b) {}\n",
    },
    {
        rule: "nursery/noPseudoElementInFunctionalPseudoClass",
        file: "a.css",
        source: '.card:is(.featured::before) { content: ""; }\nli:not(::marker) { color: red; }\n.card:is(.featured, .pinned)::before { content: ""; }\nli:not(.done)::marker { color: red; }\na:where(:before, :AFTER, :first-line, :first-letter, :hover) {}\na:has(> ::after) {}\na:matches(::before) {}\na:IS(::before) {}\na:is(:not(::before)) {}\na:is(:host(::before)) {}\na:is(::slotted(span)) {}\na:is(:nth-child(2 of ::before)) {}\na:is(::part(x)) {}\n::slotted(:is(::before)) {}\na { &:is(::before) { color: red } }\na:-webkit-any(::before) {}\n',
    },
    {
        rule: "nursery/noExcessiveNestedBlocks",
        file: "a.js",
        source: "function foo() {\n    for (const item of items) {\n        if (item.enabled) {\n            while (item.next()) {\n                try {\n                    if (item.done) {\n                        for (;;) { break; }\n                    }\n                } catch {}\n            }\n        }\n    }\n}\nif (a) {\n    if (b) {\n        if (c) {\n            if (d) {\n            } else if (e) {\n            } else if (f) {\n                switch (x) { default: do {} while (0); }\n            }\n        }\n    }\n}\nif (a) { if (b) { if (c) { if (d) { const f = () => { if (g) {} }; do {} while (0); for (k in o) {} } } } }\nclass A { m() { if (a) { if (b) { if (c) { if (d) { if (e) {} } } } } } static { if (a) { if (b) { if (c) { if (d) { if (e) {} } } } } } }\nif (a) { if (b) { if (c) { if (d) {} else { if (e) {} } } } }\nif (a) { if (b) { if (c) { if (d) {} else if (q) { if (e) {} } } } }\nif (a) { if (b) { if (c) { if (d) { x = function () { if (e) {} }; label: { if (z) {} } } } } }\nif (a) { if (b) { if (c) { for await (const x of y) { try { if (e) {} } finally {} } } } }\n",
    },
    {
        rule: "nursery/noExcessiveNestedBlocks",
        file: "a.js",
        options: { max: 2 },
        source: "function foo() {\n    for (const item of items) {\n        if (item.enabled) {\n            while (item.next()) {\n                try {\n                    if (item.done) {\n                        for (;;) { break; }\n                    }\n                } catch {}\n            }\n        }\n    }\n}\nif (a) {\n    if (b) {\n        if (c) {\n            if (d) {\n            } else if (e) {\n            } else if (f) {\n                switch (x) { default: do {} while (0); }\n            }\n        }\n    }\n}\nif (a) { if (b) { if (c) { if (d) { const f = () => { if (g) {} }; do {} while (0); for (k in o) {} } } } }\nclass A { m() { if (a) { if (b) { if (c) { if (d) { if (e) {} } } } } } static { if (a) { if (b) { if (c) { if (d) { if (e) {} } } } } } }\nif (a) { if (b) { if (c) { if (d) {} else { if (e) {} } } } }\nif (a) { if (b) { if (c) { if (d) {} else if (q) { if (e) {} } } } }\nif (a) { if (b) { if (c) { if (d) { x = function () { if (e) {} }; label: { if (z) {} } } } } }\nif (a) { if (b) { if (c) { for await (const x of y) { try { if (e) {} } finally {} } } } }\n",
    },
    {
        rule: "nursery/noExcessiveNestedBlocks",
        file: "a.css",
        source: ".a { .b { .c { .d { .e { .f { color: red; .g { color: blue; } } } } } } }\n.a { .b { .c { .d { .e { color: red; } } } } }\n@media (width >= 600px) { .a { .b { .c { .d { .e { color: red; } } } } } }\n.a { @media print { .b { .c { .d { .e { color: red; } } } } } }\n.a { .b { .c { .d { @media print { color: red; } } } } }\n.a { .b { .c { .d { .e /* x */ { .f { color: red; } } } } } }\n@keyframes k { from { color: red; } }\n.a { .b { .c { .d { @layer x { .e { color: red; } } } } } }\n@supports (display: grid) { @media print { .a { .b { .c { .d { color: red; } } } } } }\n.a { .b { .c { .d { @font-face { src: url(x); } } } } }\n.a { .b { .c { .d { .e, .f { color: red; } } } } }\n",
    },
    {
        rule: "nursery/noExcessiveNestedBlocks",
        file: "a.css",
        options: { max: 1, ignoreAtRules: ["MEDIA"] },
        source: ".a { .b { .c { .d { .e { .f { color: red; .g { color: blue; } } } } } } }\n.a { .b { .c { .d { .e { color: red; } } } } }\n@media (width >= 600px) { .a { .b { .c { .d { .e { color: red; } } } } } }\n.a { @media print { .b { .c { .d { .e { color: red; } } } } } }\n.a { .b { .c { .d { @media print { color: red; } } } } }\n.a { .b { .c { .d { .e /* x */ { .f { color: red; } } } } } }\n@keyframes k { from { color: red; } }\n.a { .b { .c { .d { @layer x { .e { color: red; } } } } } }\n@supports (display: grid) { @media print { .a { .b { .c { .d { color: red; } } } } } }\n.a { .b { .c { .d { @font-face { src: url(x); } } } } }\n.a { .b { .c { .d { .e, .f { color: red; } } } } }\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "x = this && this.a;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "x = (this && this.a) || f;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "x = !t && e && e.__esModule;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: 'x = typeof process === "object" && process.stdout && process.stdout.isTTY;\n',
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "x = l[j + 1] && l[j + 1].match(/a/);\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "x = o.t && o.t[k] !== undefined;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "x = this && this.a && this.a.b;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "if (!a || a.b === 1) {}\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: 'if (!node || node.type !== "d") {}\n',
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "if (!a || a.b !== 1 || x) {}\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "x = a && b && b.c;\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "x = super.a && super.a.b;\n",
    },
    {
        rule: "correctness/noUnusedImports",
        file: "a.ts",
        source: 'import type M from "./m";\ninterface T {\n    f: typeof M.fn;\n}\nexport type { T };\n',
    },
    {
        rule: "correctness/noUnusedImports",
        file: "a.ts",
        source: 'import M from "./m";\nexport type T = typeof M;\n',
    },
    {
        rule: "correctness/noUnusedVariables",
        file: "a.ts",
        source: "const a = 1;\nexport type T = typeof a;\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "x = /[a-z\\-0]/;\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "x = /[a-z\\-\\d]/;\n",
    },
    {
        rule: "complexity/noUselessEscapeInRegex",
        file: "a.js",
        source: "x = /[a-z\\-]/;\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.d.ts",
        source: "",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.d.ts",
        source: "// only a comment\n",
    },
    {
        rule: "suspicious/noEmptySource",
        file: "a.d.ts",
        source: '/// <reference path="b.d.ts" />\n',
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "if ((!!a)) {}\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "x = !(!!a);\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "x = Boolean(!!a);\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "x = new Boolean(!!a);\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "x = !!(!!a);\n",
    },
    {
        rule: "complexity/noExtraBooleanCast",
        file: "a.js",
        source: "if (a && (b || !!c)) {}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function f() {\n    x = function SuppressedError(e) {\n        return 1;\n    };\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function f() {\n    return { ThisExpression: (node) => g(node) };\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function f() {\n    return { A: memo(() => 1) };\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function f() {\n    return { useThing: () => 1, a: function Comp() {} };\n}\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.js",
        source: "export class A {\n    #c = 0;\n    inc() {\n        this.#c++;\n    }\n}\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.js",
        source: "export class A {\n    #c = 0;\n    inc() {\n        return this.#c++;\n    }\n}\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.js",
        source: "export class A {\n    #c = 0;\n    m() {\n        for (;; this.#c++) {}\n    }\n}\n",
    },
    {
        rule: "correctness/noUnusedPrivateClassMembers",
        file: "a.js",
        source: "export class A {\n    set #s(v) {}\n    get #g() {\n        return 1;\n    }\n    run() {\n        this.#s = 1;\n        this.#g = 1;\n    }\n}\n",
    },
    {
        rule: "style/noInlineStyles",
        file: "a.jsx",
        source: 'x = <div style={{ color: "red" }} />;\n',
    },
    {
        rule: "style/noInlineStyles",
        file: "a.jsx",
        source: 'x = <div Style="color: red" />;\n',
    },
    {
        rule: "style/noInlineStyles",
        file: "a.jsx",
        source: "x = <div style />;\n",
    },
    {
        rule: "style/noInlineStyles",
        file: "a.jsx",
        source: "x = <Comp style={s} />;\n",
    },
    {
        rule: "style/noInlineStyles",
        file: "a.jsx",
        source: "x = <svg:rect style={s} />;\n",
    },
    {
        rule: "style/noInlineStyles",
        file: "a.jsx",
        source: "x = <div {...{ style: s }} />;\n",
    },
    {
        rule: "style/noInlineStyles",
        file: "a.jsx",
        source: 'x = React.createElement("div", { style: { color: "red" } });\n',
    },
    {
        rule: "style/noInlineStyles",
        file: "a.jsx",
        source: 'x = React.createElement("div", { "style": s });\n',
    },
    {
        rule: "style/noInlineStyles",
        file: "a.jsx",
        source: 'x = createElement("div", { style: s });\n',
    },
    {
        rule: "style/noExcessiveLinesPerFile",
        file: "a.js",
        source: Array.from(
            { length: 301 },
            (_, i) => `const a${i} = ${i};`,
        ).join("\n"),
    },
    {
        rule: "style/noExcessiveLinesPerFile",
        file: "a.js",
        source: `${Array.from({ length: 300 }, (_, i) => `const a${i} = ${i};`).join("\n")}\n\n\n`,
    },
    {
        rule: "style/noExcessiveLinesPerFile",
        file: "a.js",
        source: `const t = \`\n${"x\n".repeat(60)}\`;\n${Array.from({ length: 250 }, (_, i) => `const a${i} = ${i};`).join("\n")}`,
    },
    {
        rule: "style/noExcessiveLinesPerFile",
        file: "a.js",
        source: `${"// x\n".repeat(60)}${Array.from({ length: 250 }, (_, i) => `const a${i} = ${i};`).join("\n")}`,
    },
    {
        rule: "style/noExcessiveLinesPerFile",
        file: "a.html",
        source: `<script>\n${Array.from({ length: 301 }, (_, i) => `var a${i} = ${i};`).join("\n")}\n</script>\n`,
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "if (!q || q?.[0] !== fn) {}\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "if (!m || m.b !== x) {}\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "if (!a || a.b !== -1) {}\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "if (!m || m[1] !== 1) {}\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "if (!a || 1 !== a.b) {}\n",
    },
    {
        rule: "complexity/useOptionalChain",
        file: "a.js",
        source: "if (!a || a.b !== `x`) {}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function f() {\n    function B(a, b) {}\n    const C = (a, b) => 1;\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function f() {\n    function B(props, ref) {}\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function f() {\n    const X = memo((p, q) => 1);\n}\n",
    },
    {
        rule: "correctness/noComponentHookFactories",
        file: "a.jsx",
        source: "function f() {\n    return function Intercept(opts, handler) {};\n}\n",
    },
];

/** Modules, lintero must organize their imports and exports like Biome. */
export const organized: {
    name: string;
    source: string;
}[] = [
    {
        name: "sources by kind: URLs, protocols, packages, aliases, then paths by distance",
        source: 'import sibling from "./file.js";\nimport internal from "#alias";\nimport fs from "fs";\nimport { test } from "node:test";\nimport path from "node:path";\nimport { mock } from "node:test";\nimport parent from "../parent.js";\nimport scopedLibUsingJsr from "jsr:@scoped/lib";\nimport data from "https://example.org";\nimport { B, A, b, a10, a9 } from "lib";\nimport scopedLib from "@scoped/lib";\nimport abs from "/abs/x.js";\nimport up2 from "../../up2.js";\nimport dot from ".";\nimport dotdot from "..";\nimport tilde from "~/x";\nimport dollar from "$lib";\nimport at from "@/comp";\nimport pct from "%x";\nimport u2 from "http://x.org";\nimport proto from "//cdn.org/x";\nexport { Y } from "dep";\nexport * from "./inner.js";\nexport { X } from "dep";\n',
    },
    {
        name: "names in braces in natural order, by their local names",
        source: 'import { b, B, a, A, _x, $y, Z, aB, ab, Ab, a10, a9, a1b, a01, é, z } from "names";\nimport { type T, default as d, x as y, "str" as s } from "m";\n',
    },
    {
        name: "imports of a source merge when one statement can say both",
        source: 'import type { T1 } from "package";\nimport type { T2 } from "package";\nimport * as ns from "package";\nimport D1 from "package";\nimport D2 from "package";\nimport { A } from "package";\nimport { B } from "package";\nimport { type T3 } from "package";\n',
    },
    {
        name: "attached comments move with imports, detached ones split chunks, headers stay",
        source: '// header comment\nimport F from "f";\n// attached e\nimport E from "e";\nimport D from "d"; // trailing d\n// detached\n\n// attached b\nimport B from "b";\nimport A from "a";\n',
    },
    {
        name: "statements and bare imports split chunks, exports sort apart from imports",
        source: 'import B from "b";\n\nimport A from "a";\nimport "side";\nimport Z from "z";\nimport Y from "y";\nconst x = 1;\nimport M from "m";\nimport L from "l";\nexport { e } from "e";\nexport { d } from "d";\nexport const k = 1;\n',
    },
    {
        name: "a statement after a chunk starts with a blank line",
        source: 'import A from "a";\nconst x = 1;\n',
    },
    {
        name: "a chunk after a statement starts with a blank line",
        source: 'const x = 1;\nimport B from "b";\nimport A from "a";\n',
    },
    {
        name: "a blank line stays with an import that does not move",
        source: 'import B from "b";\nimport A from "a";\n\nimport C from "c";\n',
    },
    {
        name: "a blank line goes with an import that moves",
        source: 'import A from "a";\n\nimport C from "c";\nimport B from "b";\n',
    },
    {
        name: "the header of a module stays first when its first import moves",
        source: '/** doc */\nimport B from "b";\nimport A from "a";\n',
    },
    {
        name: "comments after imports on their line move with them",
        source: 'import B from "b"; /* b */\nimport A from "a"; // a\n',
    },
    {
        name: "comments in braces move with their names",
        source: 'import {\n    b, // bee\n    a,\n} from "x";\n',
    },
    {
        name: "comments before merged imports are kept",
        source: 'import { A } from "p";\n// about B\nimport { B } from "p";\n',
    },
    {
        name: "imports with attributes come first and do not merge",
        source: 'import { A } from "p" with { type: "json" };\nimport { B } from "p" with { type: "json" };\nimport { C } from "p";\n',
    },
    {
        name: "attributes are sorted by key",
        source: 'import x from "y" with { b: "1", a: "2" };\n',
    },
    {
        name: "exports of a source by kind, named ones merged",
        source: 'export * as ns from "p";\nexport { a } from "p";\nexport * from "p";\nexport type { T } from "p";\nexport { type U } from "p";\n',
    },
    {
        name: "imports of a source by kind, types first",
        source: 'import type T from "p";\nimport type * as NS from "p";\nimport type { U } from "p";\nimport D, * as N from "p";\nimport * as M from "p";\n',
    },
    {
        name: "no blank line is needed before an export declaration",
        source: 'import A from "a";\nexport const k = 1;\n',
    },
    {
        name: "local exports sort and merge too",
        source: "export { b };\nexport { a };\n",
    },
    {
        name: "re-exports come before local exports in a chunk",
        source: 'import A from "a";\nexport { b } from "b";\nexport { x };\n',
    },
    {
        name: "an export declaration before exports needs no blank line",
        source: 'export const k = 1;\nexport { b } from "b";\n',
    },
    {
        name: "a blank line after directives stays",
        source: '"use strict";\n\nimport B from "b";\nimport A from "a";\n',
    },
    {
        name: "blank lines settle over passes like Biome's",
        source: 'foo();\nimport C from "c";\n\nimport B from "b";\nimport A from "a";\n',
    },
    {
        name: "export declarations split chunks of exports",
        source: 'export { b } from "b";\nexport const k = 1;\nexport { a } from "a";\n',
    },
    {
        name: "a hashbang is not a header",
        source: '#!/usr/bin/env node\nimport B from "b";\nimport A from "a";\n',
    },
    {
        name: "issues: an unsorted chunk of imports",
        source: 'import B from "b";\nimport A from "a";\n',
    },
    {
        name: "issues: an unsorted chunk of exports",
        source: 'export { b } from "b";\nexport { a } from "a";\n',
    },
    {
        name: "issues: imported names out of order",
        source: 'import { b, a } from "x";\n',
    },
    {
        name: "issues: exported names out of order",
        source: 'export { b, a } from "x";\n',
    },
    {
        name: "issues: local exported names out of order",
        source: "export { b, a };\n",
    },
    {
        name: "issues: attributes out of order",
        source: 'import x from "y" with { b: "1", a: "2" };\n',
    },
    {
        name: "issues: a statement after a chunk without a blank line",
        source: 'import A from "a";\nconst x = 1;\n',
    },
    {
        name: "issues: a chunk after a statement without a blank line",
        source: 'const x = 1;\nimport A from "a";\n',
    },
    {
        name: "issues: two default imports of a source stay apart",
        source: 'import A from "a";\nimport A2 from "a";\n',
    },
    {
        name: "issues: named imports of a source to merge",
        source: 'import { A } from "a";\nimport { B } from "a";\n',
    },
    {
        name: "issues: names out of order in two statements",
        source: 'import { b, a } from "x";\nimport { d, c } from "y";\n',
    },
    {
        name: "issues: a blank line does not split a chunk",
        source: 'import B from "b";\nimport A from "a";\n\nimport D from "d";\nimport C from "c";\n',
    },
    {
        name: "issues: names of a statement in an unsorted chunk count with it",
        source: 'import B from "b";\nimport { d, c } from "a";\n',
    },
    {
        name: "issues: names and a missing blank line",
        source: 'import { b, a } from "x";\nconst y = 1;\n',
    },
    {
        name: "issues: exports after imports without a blank line",
        source: 'import A from "a";\nexport { b } from "b";\n',
    },
    {
        name: "issues: an export declaration after a chunk needs no blank line",
        source: 'import A from "a";\nexport const k = 1;\n',
    },
    {
        name: "issues: exports after a statement without a blank line",
        source: 'const x = 1;\nexport { b } from "b";\n',
    },
    {
        name: "issues: an unsorted chunk and a missing blank line",
        source: 'import B from "b";\nimport A from "a";\nconst x = 1;\n',
    },
    {
        name: "issues: three named imports of a source to merge",
        source: 'import { A } from "a";\nimport { B } from "a";\nimport { C } from "a";\n',
    },
    {
        name: "issues: exported names out of order in two statements",
        source: 'export { b, a } from "x";\nexport { d, c } from "y";\n',
    },
    {
        name: "issues: an unsorted chunk of imports and one of exports",
        source: 'import B from "b";\nimport A from "a";\n\nexport { b } from "b";\nexport { a } from "a";\n',
    },
    {
        name: "issues: an unsorted chunk and names in another chunk",
        source: 'import B from "b";\nimport A from "a";\n// x\n\nimport { d, c } from "y";\n',
    },
    {
        name: "issues: names out of order in a sorted chunk",
        source: 'import { d, c } from "a";\nimport B from "b";\nimport A from "x";\n',
    },
    {
        name: "issues: two missing blank lines",
        source: 'import A from "a";\nconst x = 1;\nimport B from "b";\n',
    },
    {
        name: "issues: names reported at their statement",
        source: 'import A from "a";\n\nconst x = 1;\nimport { b, a } from "b";\n',
    },
    {
        name: "issues: a chunk reported where it starts",
        source: 'import A from "a";\nimport C from "c";\nimport B from "b";\n',
    },
    {
        name: "issues: a later chunk reported where it starts",
        source: 'import A from "a";\n\nfoo();\n\nimport C from "c";\nimport B from "b";\n',
    },
    {
        name: "issues: attributes of a statement in an unsorted chunk count with it",
        source: 'import B from "b";\nimport x from "a" with { b: "1", a: "2" };\n',
    },
    {
        name: "issues: an unsorted chunk and exported names",
        source: 'import B from "b";\nimport A from "a";\n\nexport { d, c };\n',
    },
    {
        name: "issues: names out of order in imports to merge",
        source: 'import { b, a } from "x";\nimport { d, c } from "x";\n',
    },
    {
        name: "issues: names out of order in an unsorted chunk",
        source: 'import { d, c } from "y";\nimport { b, a } from "x";\n',
    },
    {
        name: "issues: names in a chunk after a comment",
        source: 'import A from "a";\n// x\n\nimport { b, a } from "x";\n',
    },
    {
        name: "issues: blank lines missing around a statement, and an unsorted chunk",
        source: 'import A from "a";\nfoo();\nimport D from "d";\nimport C from "c";\n',
    },
    {
        name: "issues: an unsorted chunk of exports before an import",
        source: 'export { b } from "b";\nexport { a } from "a";\nimport A from "a";\n',
    },
    {
        name: "issues: chunks of imports and of exports, and exported names",
        source: 'import B from "b";\nimport A from "a";\n\nexport { b } from "b";\nexport { a } from "a";\nexport { d, c };\n',
    },
    {
        name: "issues: attributes and names in two statements",
        source: 'import x from "y" with { b: "1", a: "2" };\nimport { b, a } from "z";\n',
    },
    {
        name: "issues: names and attributes of one statement are one issue",
        source: 'import { b, a } from "x" with { b: "1", a: "2" };\n',
    },
    {
        name: "issues: exported names and a missing blank line",
        source: 'export { b, a } from "x";\nimport A from "a";\n',
    },
    {
        name: "issues: names of a statement that stays in an unsorted chunk count with it",
        source: 'import { d, c } from "a";\nimport C from "c";\nimport B from "b";\n',
    },
    {
        name: "issues: two unsorted chunks are two issues",
        source: 'import B from "b";\nimport A from "a";\n\nfoo();\n\nimport D from "d";\nimport C from "c";\n',
    },
    {
        name: "issues: local exports to merge",
        source: "export { b, a };\nexport { d, c };\n",
    },
    {
        name: "issues: names, and a statement after a blank line",
        source: 'import { b, a } from "x";\n\nfoo();\n',
    },
];
