# erictzhong.com

This is my personal website, blog, and portfolio built using:

- Framework : [Next.js](https://nextjs.org/)
- Styling : [Tailwind CSS](https://tailwindcss.com/)
- Markdown : [MDX](https://mdxjs.com/), [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote), and [gray-matter](https://github.com/jonschlinkert/gray-matter)
- Deployment: [Vercel](https://vercel.com/)

Original inspiration + template credit to [Adarsha Acharya](https://github.com/adarshaacharya)

## Editing the site

Edit the Markdown files in `src/content`. Next.js renders them at build time.

- In `home.md`, use a `#` heading for the greeting and separate paragraphs with blank lines. A single line break adds breathing room on mobile. The first paragraph also supplies the site description.
- Edit `resume.md` for the web résumé. The front matter groups roles under each organization. Put logos in `public/logos` and edit the skills below the front matter. The Download PDF button opens the separate Google Drive document through `/resume.pdf`. Replace that document to update the PDF, or change the file ID in `src/lib/resume.ts` if using a new file.
- In `pondering.md`, put the introduction under the `#` heading. Start each question with `##` and put its context below. An optional `{#slug}` at the end of the question gives it a stable link at `/pondering#slug`. A line containing `---` separates the closing message.
- For a blog post, add a file such as `blog/my-post.md`. The filename gives it the URL `/blog/my-post` and the blog index updates automatically. Use a leading `#` heading or supply a title in the optional front matter.

```md
---
title: "My post"
publishedAt: "2026-12-20"
summary: "A short description for the blog index."
---

Write the post here.
```

Use `draft: true` in the front matter to preview a post only in development.
The blog and posts are unlisted and request no indexing. Anyone with the URL can read a published post. Any files pushed to a public repository are public, including drafts.

## Quick start

Use Node.js 22.21+ (22.x) and pnpm 8.11.0.

```sh
pnpm install --frozen-lockfile
```

For a quick development preview:

```sh
pnpm dev
```

To build and view the production version locally:

```sh
pnpm build
pnpm start
```

Open [localhost:3000](http://localhost:3000) to view the site.
