import { BookCard } from "@/components/book-card";
import type { Book } from "@/data/books";

export function AnimatedBookGrid({ books }: { books: Book[] }) {
  return (
    <div className="grid grid-cols-1 divide-y divide-zinc-200 dark:divide-zinc-800/70">
      {books.map((b) => (
        <div data-fade key={b.title}>
          <BookCard book={b} />
        </div>
      ))}
    </div>
  );
}
