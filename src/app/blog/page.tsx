import type { Metadata } from "next";
import Link from "next/link";
import { BlogCard } from "@/components/blog-card";
import { BlogSection } from "@/components/blog-fade";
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
    <BlogSection className="flex-1 space-y-8">
      <h1 data-fade className="text-5xl font-semibold tracking-tight">
        Blog
      </h1>
      <ul className="space-y-6">
        {blogs.map((blog) => (
          <li data-fade key={blog.slug}>
            <Link
              href={`/blog/${encodeURIComponent(blog.slug)}`}
              className="group block rounded-2xl"
            >
              <BlogCard blog={blog} />
            </Link>
          </li>
        ))}
      </ul>
    </BlogSection>
  );
}
