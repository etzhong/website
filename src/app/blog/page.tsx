import type { Metadata } from "next";
import Link from "next/link";
import { BlogCard } from "@/components/blog-card";
import { BlogFade } from "@/components/blog-fade";
import { siteMetadata } from "@/data/siteMetadata";
import { getAllBlogs } from "@/lib/blogs";

const description = `Notes and essays by ${siteMetadata.author}.`;
const title = `Blog | ${siteMetadata.title}`;

export const metadata: Metadata = {
  title: "Blog",
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "/blog",
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [siteMetadata.socialBanner],
  },
};

export default async function Blog() {
  const blogs = await getAllBlogs();

  return (
    <section className="flex-1 space-y-8">
      <BlogFade as="h1" className="text-5xl font-semibold tracking-tight">
        Blog
      </BlogFade>
      <ul className="space-y-6">
        {blogs.map((blog, index) => (
          <BlogFade
            as="li"
            key={blog.slug}
            delay={Math.min((index + 1) * 0.08, 0.3)}
          >
            <Link
              href={`/blog/${encodeURIComponent(blog.slug)}`}
              className="group block rounded-2xl"
            >
              <BlogCard blog={blog} />
            </Link>
          </BlogFade>
        ))}
      </ul>
    </section>
  );
}
