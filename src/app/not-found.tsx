import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="space-y-6">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">404</p>
      <h1 className="text-5xl font-semibold tracking-tight">Page not found</h1>
      <Link href="/" className="inline-block border-b">
        ← Back home
      </Link>
    </section>
  );
}
