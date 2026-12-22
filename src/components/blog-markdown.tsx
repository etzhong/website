import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { BlogFade } from "@/components/blog-fade";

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
      h1: (props) => <BlogFade as="h1" {...props} />,
      h2: (props) => <BlogFade as="h2" {...props} />,
      h3: (props) => <BlogFade as="h3" {...props} />,
      h4: (props) => <BlogFade as="h4" {...props} />,
      h5: (props) => <BlogFade as="h5" {...props} />,
      h6: (props) => <BlogFade as="h6" {...props} />,
      p: (props) => <BlogFade as="p" {...props} />,
      li: (props) => <BlogFade as="li" {...props} />,
    },
  });

  return (
    <article className="prose prose-zinc prose-quoteless max-w-none dark:prose-invert prose-li:marker:text-zinc-500">
      {content}
    </article>
  );
}
