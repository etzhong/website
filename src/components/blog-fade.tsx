"use client";

import { observeFades } from "@/lib/fade";
import type { ReactNode } from "react";

export function BlogSection({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <section ref={observeFades} className={className}>
      {children}
    </section>
  );
}
