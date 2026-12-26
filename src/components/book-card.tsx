import Image from "next/image";
import type { Book } from "@/data/books";

export function BookCard({ book }: { book: Book }) {
  const Wrapper = book.link ? "a" : "div";

  return (
    <Wrapper
      href={book.link}
      target={book.link ? "_blank" : undefined}
      rel={book.link ? "noopener noreferrer" : undefined}
      className="
        group relative isolate -mx-3 grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 px-3 py-5
        sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-x-6 sm:gap-y-2 sm:py-6
        before:pointer-events-none before:absolute before:inset-x-0 before:-inset-y-px
        before:-z-10 before:rounded-xl before:border before:border-blue-400/35
        before:bg-blue-500/[0.06] before:shadow-[0_0_20px_#2387ff1f] before:opacity-0
        motion-safe:before:transition-opacity motion-safe:before:duration-200
        hover:before:opacity-100 focus-visible:before:opacity-100
        outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#1762a6] dark:focus-visible:outline-[#73baff]
      "
    >
      <div className="relative h-24 sm:row-span-2 sm:h-28">
        {book.cover ? (
          <Image
            src={book.cover}
            alt=""
            fill
            unoptimized
            className="
              object-contain object-left
              motion-safe:transition-[scale,filter] motion-safe:duration-200
              motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105
              group-hover:drop-shadow-[0_0_10px_#2285ff80] group-focus-visible:drop-shadow-[0_0_10px_#2285ff80]
            "
          />
        ) : (
          <div className="flex h-full items-center text-xs text-zinc-500 dark:text-zinc-400">
            no cover
          </div>
        )}
      </div>

      <div className="sm:self-end">
        <h3
          className="
            text-base sm:text-lg
            leading-snug font-semibold text-pretty transition-colors
            group-hover:text-shadow-[0_0_12px_var(--glow)] group-focus-visible:text-shadow-[0_0_12px_var(--glow)]
            group-hover:text-[#1762a6] group-focus-visible:text-[#1762a6]
            dark:group-hover:text-[#73baff] dark:group-focus-visible:text-[#73baff]
          "
        >
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-pretty text-zinc-600 dark:text-zinc-400">
          {book.author}
          {book.year && <span className="opacity-60"> · {book.year}</span>}
        </p>
      </div>

      {book.notes || book.tags?.length ? (
        <div className="col-span-full space-y-2 sm:col-start-2 sm:self-start">
          {book.notes && (
            <p className="text-[0.9375rem] leading-relaxed text-pretty text-zinc-700 dark:text-zinc-300">
              {book.notes}
            </p>
          )}
          {book.tags?.length ? (
            <div className="flex flex-wrap gap-2">
              {book.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-zinc-100 dark:bg-zinc-800/60 px-2 py-0.5 text-xs text-zinc-700 dark:text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </Wrapper>
  );
}
