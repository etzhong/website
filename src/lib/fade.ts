// The first observer delivery describes the opening viewport, including hidden rows.
export function observeFades(root: HTMLElement | null) {
  if (!root) return;
  const items = root.querySelectorAll<HTMLElement>("[data-fade]");
  // A slow bundle can arrive after the CSS fallback has shown the page.
  const fallback = items[0]
    ?.getAnimations()
    .find(
      (animation) =>
        animation instanceof CSSAnimation &&
        animation.animationName === "show-content",
    );
  if (fallback?.playState === "finished") return;

  const print = matchMedia("print");
  let initial = true;
  const observer = new IntersectionObserver(
    (entries) => {
      if (print.matches) return;
      const entering = new Set<Element>();
      let firstTop: number | undefined;
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.01) continue;
        const item = entry.target as HTMLElement;
        observer.unobserve(item);
        entering.add(item);

        // Nested roles and list items can already be fading with their parent.
        const parent = item.parentElement?.closest("li");
        if (parent && entering.has(parent)) {
          item.dataset.revealed = "group";
        } else if (initial) {
          // Stagger by distance, so dense pages don't take longer to appear.
          const top = Math.max(0, entry.boundingClientRect.top);
          firstTop ??= top;
          const step = Math.round((top - firstTop) / 115);
          item.style.setProperty("--fade-step", String(Math.min(step, 3)));
          item.dataset.revealed = "item";
        } else {
          item.dataset.revealed = "scroll";
        }
      }
      initial = false;
    },
    // Let the first line clear the bottom edge before it starts fading in.
    { threshold: 0.01, rootMargin: "0px 0px -40px 0px" },
  );

  // A compact print layout can bring offscreen rows into view temporarily.
  function watchScreen() {
    observer.disconnect();
    observer.takeRecords();
    if (!print.matches) {
      items.forEach((item) => {
        if (!item.dataset.revealed) observer.observe(item);
      });
    }
  }
  watchScreen();
  root.dataset.observingFades = "";
  print.addEventListener("change", watchScreen);
  return () => {
    delete root.dataset.observingFades;
    print.removeEventListener("change", watchScreen);
    observer.disconnect();
    items.forEach((item) => {
      delete item.dataset.revealed;
      item.style.removeProperty("--fade-step");
    });
  };
}
