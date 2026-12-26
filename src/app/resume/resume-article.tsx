"use client";

import type { ReactNode } from "react";
import { observeFades } from "@/lib/fade";
import styles from "./resume.module.css";

export function ResumeArticle({ children }: { children: ReactNode }) {
  return (
    <article ref={observeFades} className={styles.resume}>
      {children}
    </article>
  );
}
