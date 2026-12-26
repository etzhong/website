"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

// Pairs of pad coordinates in each SVG's local coordinate system.
type Route = [number, number, number, number];
const upper: Route[] = [
  [330, 37, 396, 159],
  [235, 127, 332, 224],
  [347, 203, 339, 369],
];
const lower: Route[] = [
  [38, 157, 147, 170],
  [44, 363, 146, 196],
  [45, 130, 116, 27],
];

function discharge(board: Element, [x, y, endX, endY]: Route) {
  const contact = (x: number, y: number) =>
    board.querySelector(`use[x="${x}"][y="${y}"]`)?.parentElement;
  const start = contact(x, y);
  const end = contact(endX, endY);
  if (!start || !end) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (const trace of start === end ? [start] : [start, end]) {
    trace.animate(
      [
        {
          color: "#83caff",
          opacity: 0.78,
          filter: "drop-shadow(0 0 4px #238aff)",
          offset: 0.12,
        },
        { color: "#559aff", opacity: 0.52, offset: 0.44 },
      ],
      { duration: reduced ? 400 : 780, easing: "ease-out" },
    );
  }
  if (reduced) return;

  // Displace each segment perpendicular to the gap, keeping both ends pinned.
  const dx = endX - x,
    dy = endY - y;
  let d = `M${x} ${y}`;
  for (let i = 1; i < 18; i++) {
    const t = i / 18,
      jitter = (Math.random() - 0.5) * 0.16;
    const px = x + dx * t - dy * jitter,
      py = y + dy * t + dx * jitter;
    d += `L${px} ${py}`;
    if (i === 7)
      d += `l${dx * 0.1 + dy * 0.12} ${dy * 0.1 - dx * 0.12}l${dy * 0.09} ${-dx * 0.09}M${px} ${py}`;
  }
  const arc = document.createElementNS("http://www.w3.org/2000/svg", "path");
  arc.setAttribute("class", "arc");
  arc.setAttribute("d", d + `L${endX} ${endY}`);
  start.parentElement?.append(arc);
  const spark = arc.animate(
    [
      { opacity: 0 },
      { opacity: 1, offset: 0.12 },
      { opacity: 0.88, offset: 0.36 },
      { opacity: 0 },
    ],
    550,
  );
  spark.onfinish = () => arc.remove();
}

// Preserve each page's trace assignments from the single-page design.
const firstTrace: Record<string, number> = {
  "/": 4,
  "/bookshelf": 9,
  "/pondering": 19,
  "/resume": 21,
};

export function CircuitEffects({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const container = ref.current!;
    const main = document.querySelector("main")!;
    const right = container.querySelector(".right")!;
    const left = container.querySelector(".left")!;
    const upperTraces = right.querySelectorAll(".trace");
    const lowerTraces = left.querySelectorAll(".trace");
    const desktop = matchMedia("(min-width: 1024px)");
    const portrait = main.querySelector<HTMLButtonElement>(".portrait");
    let strike = 0;
    // The pointer can stay on the same navigation link across a route change.
    let pointed = matchMedia("(hover: hover)").matches
      ? main.querySelector("a:hover, .portrait:hover")
      : null;
    pointed?.setAttribute("data-pointed", "");

    function clearArcs() {
      container
        .getAnimations({ subtree: true })
        .forEach((animation) => animation.cancel());
      container.querySelectorAll(".arc").forEach((arc) => arc.remove());
    }
    function spark() {
      clearArcs();
      const narrow =
        right.clientWidth < right.querySelector("svg")!.clientWidth * 0.58;
      discharge(
        right,
        narrow ? [418, 159, 446, 271] : upper[strike % upper.length],
      );
      discharge(
        left,
        narrow ? [21, 169, 26, 375] : lower[strike % lower.length],
      );
      strike++;
    }
    // Assign a different pair of traces to each interactive element in page order.
    function illuminate(link: Element | null) {
      if (!desktop.matches) link = null;
      let index = -1;
      if (link === portrait && portrait) {
        index = 30;
      } else if (link) {
        const inNav = link.closest("nav");
        const links = main.querySelectorAll(inNav ? "nav a" : "a:not(nav a)");
        index =
          Array.from(links).indexOf(link) +
          (inNav ? 0 : (firstTrace[pathname] ?? 4));
      }
      const a = index % upperTraces.length;
      const b =
        (a * 3 + 1 + Math.floor(index / upperTraces.length)) %
        lowerTraces.length;
      upperTraces.forEach((trace, i) => trace.classList.toggle("on", i === a));
      lowerTraces.forEach((trace, i) => trace.classList.toggle("on", i === b));
    }

    // Touch browsers can keep :hover active after a tap. Track only mouse and pen.
    const focused = () =>
      main.querySelector("a:focus-visible, .portrait:focus-visible");
    function point(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const target = event.target;
      if (!(target instanceof Element) || !target.matches("a, .portrait"))
        return;
      pointed?.removeAttribute("data-pointed");
      pointed = event.type === "pointerenter" ? target : null;
      pointed?.setAttribute("data-pointed", "");
      illuminate(pointed ?? focused());
    }
    function focus(event: FocusEvent) {
      illuminate(event.type === "focusin" ? (focused() ?? pointed) : pointed);
    }
    function sync() {
      if (portrait) {
        portrait.disabled = !desktop.matches;
        if (desktop.matches)
          portrait.setAttribute(
            "aria-label",
            "Send an electric arc through the circuit board",
          );
        else portrait.removeAttribute("aria-label");
      }
      if (!desktop.matches) clearArcs();
      illuminate(pointed ?? focused());
    }

    sync();
    const controller = new AbortController();
    const { signal } = controller;
    main.addEventListener("pointerenter", point, { capture: true, signal });
    main.addEventListener("pointerleave", point, { capture: true, signal });
    main.addEventListener("focusin", focus, { signal });
    main.addEventListener("focusout", focus, { signal });
    portrait?.addEventListener("click", spark, { signal });
    desktop.addEventListener("change", sync, { signal });
    return () => {
      controller.abort();
      pointed?.removeAttribute("data-pointed");
      illuminate(null);
      clearArcs();
    };
  }, [pathname]);
  return (
    <div ref={ref} aria-hidden="true">
      {children}
    </div>
  );
}
