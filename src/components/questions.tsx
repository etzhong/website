"use client";

import type { ReactNode } from "react";
import { observeFades } from "@/lib/fade";
import styles from "./questions.module.css";

type Question = { id?: string; question: string; context?: ReactNode };

export function Questions({
  title,
  intro,
  questions,
  closing,
}: {
  title: string;
  intro: ReactNode;
  questions: Question[];
  closing: ReactNode;
}) {
  return (
    <div ref={observeFades} className={styles.pondering}>
      <section className="space-y-6 lg:space-y-8">
        <h1 data-fade className="text-5xl font-semibold tracking-tight">
          {title}
        </h1>
        <p data-fade className="my-4">
          {intro}
        </p>
      </section>
      <ol role="list">
        {questions.map(({ id, question, context }, index) => (
          <li id={id} data-fade key={id ?? question}>
            <h2>
              <span className={styles.index} aria-hidden="true">
                0x{index.toString(16).padStart(2, "0")}
                <svg
                  width="32"
                  height="14"
                  viewBox="0 0 32 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="M0 10h11l6-6h6" />
                  <circle cx="27" cy="4" r="3.2" />
                </svg>
              </span>
              <span>{question}</span>
            </h2>
            {context && <p>{context}</p>}
          </li>
        ))}
      </ol>
      <div data-fade className={styles.coffee}>
        <svg
          width="24"
          height="24"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8h14v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4ZM17 9h1a3 3 0 0 1 0 6h-1M6 2v3m4-3v3m4-3v3" />
        </svg>
        <p>{closing}</p>
      </div>
    </div>
  );
}
