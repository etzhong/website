import type { Blog } from "@/lib/blogs";
import { formatDate } from "@/lib/utils";

export function BlogDetails({ blog }: { blog: Blog }) {
  return (
    <>
      {blog.publishedAt && (
        <>
          <time dateTime={blog.publishedAt}>
            {formatDate(blog.publishedAt)}
          </time>
          {" · "}
        </>
      )}
      {blog.readingTime.text}
    </>
  );
}
