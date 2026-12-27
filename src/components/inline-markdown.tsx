import { compileMDX } from "next-mdx-remote/rsc";

export async function InlineMarkdown({ source }: { source: string }) {
  const { content } = await compileMDX({
    source,
    options: { mdxOptions: { format: "md" } },
    components: {
      p: ({ children }) => children,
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
