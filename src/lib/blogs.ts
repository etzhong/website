import { cache } from "react";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { ENV } from "@/lib/env";

const CONTENT_DIR = path.join(process.cwd(), "src/content/blog");

export type Blog = {
  slug: string;
  title: string;
  publishedAt?: string;
  summary?: string;
  draft?: boolean;
  content: string;
  readingTime: ReturnType<typeof readingTime>;
};

async function readBlog(filename: string): Promise<Blog> {
  const slug = path.basename(filename, ".md");
  const source = await readFile(path.join(CONTENT_DIR, filename), "utf8");
  const { data, content } = matter(source);
  const heading = content.match(/^\s*# (.+)/);
  const body = heading ? content.slice(heading[0].length) : content;

  return {
    slug,
    title: data.title ?? heading?.[1] ?? slug.replaceAll("-", " "),
    publishedAt:
      data.publishedAt instanceof Date
        ? data.publishedAt.toISOString().slice(0, 10)
        : data.publishedAt,
    summary: data.summary,
    draft: data.draft,
    content: body,
    readingTime: readingTime(body),
  };
}

export const getAllBlogs = cache(async () => {
  const files = await readdir(CONTENT_DIR);
  const blogs = await Promise.all(
    files.filter((name) => name.endsWith(".md")).map(readBlog),
  );

  return blogs
    .filter((blog) => ENV.NODE_ENV !== "production" || !blog.draft)
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
});

export async function getBlogParams() {
  const blogs = await getAllBlogs();
  return blogs.map(({ slug }) => ({ slug }));
}

export const getBlogBySlug = cache(async (slug: string) => {
  const blogs = await getAllBlogs();
  return blogs.find((blog) => blog.slug === slug) ?? null;
});
