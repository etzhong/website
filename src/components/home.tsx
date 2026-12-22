"use client";

import Image from "next/image";
import headshot from "../../public/_static/headshot.jpg";
import { SOCIALS } from "../data/socials";
import { SocialLink } from "@/components/social-link";
import type { ReactNode } from "react";
import { LINKS } from "@/lib/constants";
import { motion, useReducedMotion } from "framer-motion";

export function Home({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: ReactNode[];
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

  const groupVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };
  const childVariants = reduce
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.25 } },
      }
    : {
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
      };

  return (
    <section className="mb-5 flex min-h-[calc(100svh-12rem)] flex-col justify-center pb-10 md:min-h-[calc(100svh-14rem)] md:pb-20">
      {/* Avatar */}
      <motion.div
        initial={blockHidden}
        whileInView={blockShow(0)}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div
          className="
              h-32 w-32 overflow-hidden rounded-full mb-5
              transition-all duration-300 ease-out
              hover:scale-[1.1] hover:-translate-y-1.5
              hover:shadow-[0_0_95px_rgba(255,255,255,0.5)] dark:hover:shadow-[0_0_95px_rgba(255,255,255,0.35)]
              hover:ring-1 hover:ring-white/80 dark:hover:ring-white/40
              hover:brightness-[1.12]
            "
        >
          <Image
            src={headshot}
            width={256}
            height={256}
            alt="Eric Zhong"
            priority
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>

      {/* Headline */}
      <motion.h1
        className="text-5xl font-bold"
        initial={blockHidden}
        whileInView={blockShow(0.05)}
        viewport={{ once: true, amount: 0.2 }}
      >
        {title}
      </motion.h1>
      <div className="h-2"></div>

      {/* Body */}
      <div className="text-gray-700 dark:text-gray-300">
        {paragraphs.map((paragraph, index) => (
          <motion.p
            key={index}
            className="mt-4 mb-4"
            initial={blockHidden}
            whileInView={blockShow(0.1 + index * 0.06)}
            viewport={{ once: true, amount: 0.2 }}
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      {/* Resume */}
      <motion.div
        initial={blockHidden}
        whileInView={blockShow(0.1 + paragraphs.length * 0.06)}
        viewport={{ once: true, amount: 0.2 }}
      >
        <a
          href={LINKS.RESUME}
          target="_blank"
          rel="noopener noreferrer"
          className="
              inline-block
              rounded-lg border border-zinc-300/30 dark:border-zinc-700/30
              px-6 py-2.5 text-sm font-medium text-center
              transition-all duration-300 ease-out
              cursor-pointer select-none
              hover:scale-[1.1] hover:-translate-y-[3px]
              hover:shadow-[0_0_75px_rgba(255,255,255,0.55)] dark:hover:shadow-[0_0_75px_rgba(255,255,255,0.4)]
              hover:ring-1 hover:ring-white/95 dark:hover:ring-white/75
              hover:border-white/60 dark:hover:border-white/50
              hover:brightness-[1.2]
            "
        >
          View Resume
        </a>
      </motion.div>

      <motion.div
        className="flex space-x-4 mb-2 mt-6"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={groupVariants}
      >
        {SOCIALS.map((social) => (
          <motion.div key={social.label} variants={childVariants}>
            <SocialLink
              aria-label={`Follow on ${social.label}`}
              href={social.href}
              icon={social.icon}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
