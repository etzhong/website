import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

function CustomLink(props: { href: string; children: React.ReactNode }) {
  const { href, ...rest } = props;

  if (href.startsWith("/")) {
    return <Link href={href} {...rest} />;
  }

  if (href.startsWith("#")) {
    return <a {...props} />;
  }

  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

export async function BlogMarkdown({ source }: { source: string }) {
  const { content } = await compileMDX({
    source,
    options: {
      mdxOptions: {
        format: "md",
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypePrettyCode,
            {
              theme: "one-dark-pro",
              keepBackground: false,
            },
          ],
          [
            rehypeAutolinkHeadings,
            {
              properties: {
                className: ["anchor"],
              },
            },
          ],
        ],
      },
    },
    components: {
      a: CustomLink,
      h1: (props) => <h1 {...props} data-fade />,
      h2: (props) => <h2 {...props} data-fade />,
      h3: (props) => <h3 {...props} data-fade />,
      h4: (props) => <h4 {...props} data-fade />,
      h5: (props) => <h5 {...props} data-fade />,
      h6: (props) => <h6 {...props} data-fade />,
      p: (props) => <p {...props} data-fade />,
      li: (props) => <li {...props} data-fade />,
    },
  });

  return (
    <article className="prose prose-zinc prose-quoteless max-w-none dark:prose-invert prose-li:marker:text-zinc-500">
      {content}
    </article>
  );
}
