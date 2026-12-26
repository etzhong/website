import { Children } from "react";
import { compileMDX } from "next-mdx-remote/rsc";

export async function InlineMarkdown({ source }: { source: string }) {
  const { content } = await compileMDX({
    source,
    options: { mdxOptions: { format: "md" } },
    components: {
      p: ({ children }) =>
        Children.map(children, (child) => {
          if (typeof child !== "string" || !child.includes("\n")) return child;
          // Keep a normal space on desktop and allow extra paragraph breaks on mobile.
          return child.split("\n").map((line, index, lines) => {
            const text = index < lines.length - 1 ? line + " " : line;
            return index ? (
              <span key={index} className="continuation">
                {text}
              </span>
            ) : (
              text
            );
          });
        }),
      a: ({ href, children }) => (
        <a
          href={href}
          className="border-b"
          target={href?.startsWith("https://") ? "_blank" : undefined}
          rel="noopener noreferrer"
        >
          {children}
        </a>
      ),
    },
  });
  return content;
}
