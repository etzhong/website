import type { Metadata } from "next";
import Link from "next/link";
import { getBlogBySlug } from "@/lib/blogs";
import { BlogMarkdown } from "@/components/blog-markdown";
import { siteMetadata } from "@/data/siteMetadata";
import { notFound } from "next/navigation";
import { BlogDetails } from "@/components/blog-details";
import { BlogSection } from "@/components/blog-fade";

type BlogPageParams = Promise<{ slug: string }>;

export { getBlogParams as generateStaticParams } from "@/lib/blogs";

export async function generateMetadata({
  params,
}: {
  params: BlogPageParams;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) {
    notFound();
  }

  const ogImage = `/blog/${encodeURIComponent(slug)}/og`;

  return {
    title: blog.title,
    description: blog.summary,
    robots: { index: false, follow: false },
    openGraph: {
      title: blog.title,
      description: blog.summary,
      siteName: siteMetadata.title,
      locale: "en_US",
      type: "article",
      publishedTime: blog.publishedAt,
      url: "./",
      authors: siteMetadata.author,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.summary,
      images: [ogImage],
    },
  };
}

export default async function Blog({ params }: { params: BlogPageParams }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <BlogSection className="min-w-0 pb-8">
      <Link
        href="/blog"
        className="text-sm text-zinc-600 hover:underline dark:text-zinc-400"
      >
        ← Blog
      </Link>
      <h1
        data-fade
        className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
      >
        {blog.title}
      </h1>
      <p
        data-fade
        className="mt-4 mb-8 border-b border-zinc-200 pb-6 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
      >
        <BlogDetails blog={blog} />
      </p>
      <BlogMarkdown source={blog.content} />
    </BlogSection>
  );
}
