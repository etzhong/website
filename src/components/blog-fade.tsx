"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type BlogFadeProps = {
  as: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "li";
  delay?: number;
  className?: string;
  children?: ReactNode;
};

export function BlogFade({ as, delay = 0, ...props }: BlogFadeProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      {...props}
      data-blog-fade=""
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduce ? 0.25 : 0.45,
        delay,
        ease: [0.22, 0.61, 0.36, 1],
      }}
    />
  );
}
