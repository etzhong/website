import { readFile } from "node:fs/promises";
import path from "node:path";
import { Children } from "react";
import matter from "gray-matter";
import { CONTACTS } from "@/data/socials";
import { SocialLink } from "@/components/social-link";
import { Timeline } from "./timeline";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { siteMetadata } from "@/data/siteMetadata";
import { ResumeArticle } from "./resume-article";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Resume",
};

export default async function ResumePage() {
  const source = await readFile(
    path.join(process.cwd(), "src/content/resume.md"),
    "utf8",
  );
  const { data, content } = matter(source);
  return (
    <ResumeArticle>
      <div data-fade className={styles.intro}>
        <h1>
          <span className="intro-name">{siteMetadata.author}</span>
        </h1>
        <a
          className={styles.download}
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download PDF (opens in a new tab)"
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
          </svg>
          Download PDF
        </a>
      </div>
      <div data-fade className={`socials ${styles.contacts}`}>
        {CONTACTS.map((contact) => (
          <SocialLink key={contact.href} {...contact} />
        ))}
      </div>
      <p data-fade className={styles.summary}>
        {data.intro}
      </p>
      <h2 data-fade>Experience</h2>
      <Timeline entries={data.experience} />
      <h2 data-fade>Education</h2>
      <Timeline entries={data.education} education />
      <MDXRemote
        source={content}
        components={{
          h2: (props) => <h2 data-fade {...props} />,
          p: ({ children }) => {
            const [label, ...skills] = Children.toArray(children);
            return (
              <p data-fade className={styles.skill}>
                {label} <span>{skills}</span>
              </p>
            );
          },
          em: ({ children }) => (
            <span className="inline-block">{children}</span>
          ),
        }}
        options={{ mdxOptions: { format: "md" } }}
      />
    </ResumeArticle>
  );
}
