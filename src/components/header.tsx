"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

const pages = ["home", "resume", "bookshelf", "pondering"];

export function Header() {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const signal = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const menu = nav.current!;
    const bar = signal.current!;
    const link = menu.querySelector<HTMLElement>('[aria-current="page"]');
    bar.hidden = !link;
    if (!link) return;

    const align = () => {
      const inset = parseFloat(getComputedStyle(link).paddingLeft);
      bar.style.left = `${link.offsetLeft + inset}px`;
      bar.style.right = `${menu.clientWidth - link.offsetLeft - link.offsetWidth + inset}px`;
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(menu);
    observer.observe(link, { box: "border-box" });
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="site-header my-10 tracking-tight">
      <nav
        ref={nav}
        aria-label="Main"
        className="relative flex w-fit gap-2 max-[390px]:gap-1 max-[360px]:text-sm"
      >
        {pages.map((name) => {
          const href = name === "home" ? "/" : `/${name}`;
          return (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="px-2 py-1 max-[390px]:px-1 text-neutral-500 dark:text-[#a1a1aa] aria-[current=page]:text-neutral-900 dark:aria-[current=page]:text-[#f5f5f5]"
            >
              {name}
            </Link>
          );
        })}
        <span
          ref={signal}
          hidden
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-0.5 h-[2px] rounded-full bg-[var(--signal)] shadow-[0_0_4px_#4ca7ff99,0_0_11px_#1283ff66]"
        />
      </nav>
    </header>
  );
}
