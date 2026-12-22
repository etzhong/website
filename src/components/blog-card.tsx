import type { Blog } from "@/lib/blogs";
import { BlogDetails } from "@/components/blog-details";

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <article className="space-y-3 rounded-2xl border border-zinc-200 p-6 transition duration-300 group-hover:border-zinc-400 group-hover:shadow-[0_0_40px_rgba(255,255,255,0.12)] motion-safe:group-hover:-translate-y-1 md:p-7 dark:border-zinc-800 dark:group-hover:border-zinc-600">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        <BlogDetails blog={blog} />
      </p>
      <h2 className="flex items-center justify-between gap-4 text-2xl font-semibold tracking-tight">
        {blog.title}
        <span
          aria-hidden="true"
          className="text-zinc-500 transition-transform motion-safe:group-hover:translate-x-1"
        >
          →
        </span>
      </h2>
      {blog.summary && (
        <p className="text-zinc-700 dark:text-zinc-300">{blog.summary}</p>
      )}
    </article>
  );
}
