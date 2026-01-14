import { CompositeDecorator, RTConfig } from ".";

export const linkify: CompositeDecorator = {
	strategy:
		/(http:\/\/|https:\/\/|www\.)([a-zA-Z0-9\.\-%/\?&_=\+#:~!,\'\*\^$]+)/,
	Component: (props) => {
		const match = props.match;
		const protocol = match[1];
		const url = match[2];
		const href = protocol + url;
		if (props.block.type === "code-block") {
			return href;
		} else {
			return (
				<a href={href.startsWith("www") ? `http://${href}` : href}>{href}</a>
			);
		}
	},
};

export const testConfig: Partial<RTConfig> = {
	blockComponents: {
		"header-three": ({ children }) => (
			<h3 className="u-text-center">{children}</h3>
		),
		"unordered-list-item": {
			element: "li",
			wrapper: ({ children }) => <ul className="bullet-list">{children}</ul>,
		},
		"code-block": ({ children }) => (
			<pre>
				<code>{children}</code>
			</pre>
		),
		blockquote: ({ children, block }) => (
			<blockquote cite={block.data?.cite}>{children}</blockquote>
		),
	},
	inlineStyleComponents: {
		KBD: "kbd",
		HIGHLIGHT: ({ children }) => (
			<strong style={{ textDecoration: "underline" }}>{children}</strong>
		),
	},
	entityComponents: {
		IMAGE: ({ data }) => (
			<img
				src={data.src}
				width={data.width}
				height={data.height}
				alt={data.alt}
			/>
		),
	},
	decorators: [
		{
			strategy: "\n",
			Component: (props) => {
				if (props.block.type === "code-block") {
					return props.children;
				} else {
					return <br />;
				}
			},
		},
		linkify,
		{
			strategy: /#\w+/,
			Component: (props) => {
				if (props.block.type === "code-block") {
					return props.children;
				} else {
					return <span className="hashtag">{props.children}</span>;
				}
			},
		},
	],
};
