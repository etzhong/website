"use client";

import {
  CURRENTLY_READING,
  PLAN_TO_READ,
  FINISHED_READING,
} from "@/data/books";
import { AnimatedBookGrid } from "@/components/animated-book-grid";
import { observeFades } from "@/lib/fade";

const shelves = [
  {
    title: "Currently Reading",
    books: CURRENTLY_READING,
    icon: "M12 6C9 4 6 4 2 4.5V19c4-.5 7-.5 10 1 3-1.5 6-1.5 10-1V4.5C18 4 15 4 12 6ZM12 6v14",
  },
  {
    title: "Plan to Read",
    books: PLAN_TO_READ,
    icon: "M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z",
  },
  {
    title: "Finished Reading",
    books: FINISHED_READING,
    icon: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM8 12l3 3 5-6",
  },
];

export default function Bookshelf() {
  return (
    <div ref={observeFades} className="space-y-10 sm:space-y-12">
      {/* Title + subtitle */}
      <section className="space-y-5">
        <h1 data-fade className="text-5xl font-semibold tracking-tight">
          What I&apos;ve been reading...
        </h1>

        <p
          data-fade
          className="leading-relaxed text-pretty text-zinc-700 dark:text-zinc-300"
        >
          A living shelf of notable things I&apos;m currently reading, plan to
          read, or already read. Currently a mix of technical, introspective,
          and just-for-fun.
        </p>
      </section>

      {shelves.map(({ title, books, icon }) => (
        <section key={title}>
          <h2
            data-fade
            className="mb-1 flex items-center gap-3 text-xl font-semibold tracking-tight text-[#1762a6] after:ml-1 after:flex-1 after:border-t after:border-current/35 dark:text-[#73baff] sm:mb-2 sm:text-[1.375rem]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5 shrink-0 sm:size-[22px]"
            >
              <path d={icon} />
            </svg>
            {title}
          </h2>
          <AnimatedBookGrid books={books} />
        </section>
      ))}
    </div>
  );
}
