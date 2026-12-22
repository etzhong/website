"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Question = { question: string; context?: ReactNode };

function QuestionItem({
  question,
  index,
  reduce,
}: {
  question: Question;
  index: number;
  reduce: boolean;
}) {
  const staggerDelay = Math.min(index * 0.08, 0.3);
  const ease = [0.22, 0.61, 0.36, 1] as const;

  const itemHidden = reduce ? { opacity: 0 } : { opacity: 0, y: 14 };
  const itemShow = reduce
    ? { opacity: 1, transition: { duration: 0.25, delay: staggerDelay } }
    : {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.35,
          delay: staggerDelay,
          ease,
        },
      };

  return (
    <motion.li
      className="space-y-2"
      initial={itemHidden}
      whileInView={itemShow}
      viewport={{ once: true, amount: 0.5 }}
    >
      <div className="text-zinc-900 dark:text-zinc-100">
        {question.question}
      </div>
      {question.context && (
        <div className="text-sm text-zinc-600 dark:text-zinc-400">
          {question.context}
        </div>
      )}
    </motion.li>
  );
}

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
  const reduce = useReducedMotion() ?? false;
  const ease = [0.22, 0.61, 0.36, 1] as const;

  const blockHidden = reduce ? { opacity: 0 } : { opacity: 0, y: 18 };
  const blockShow = (delay = 0) =>
    reduce
      ? { opacity: 1, transition: { duration: 0.25, delay } }
      : {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, delay, ease },
        };

  return (
    <div className="space-y-12 lg:space-y-16">
      <section className="space-y-6 lg:space-y-8">
        <motion.h1
          className="text-5xl font-semibold tracking-tight"
          initial={blockHidden}
          whileInView={blockShow(0.0)}
          viewport={{ once: true, amount: 0.2 }}
        >
          {title}
        </motion.h1>

        <motion.p
          className="mt-4 mb-4"
          initial={blockHidden}
          whileInView={blockShow(0.08)}
          viewport={{ once: true, amount: 0.2 }}
        >
          {intro}
        </motion.p>
      </section>

      <ul className="space-y-6 text-xl leading-relaxed">
        {questions.map((question, index) => (
          <QuestionItem
            key={index}
            question={question}
            index={index}
            reduce={reduce}
          />
        ))}
      </ul>

      <motion.div
        className="pt-8 text-sm text-zinc-500 dark:text-zinc-500"
        initial={blockHidden}
        whileInView={blockShow(0)}
        viewport={{ once: true, amount: 0.2 }}
      >
        {closing}
      </motion.div>
    </div>
  );
}
