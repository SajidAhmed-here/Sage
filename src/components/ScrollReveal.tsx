"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide scroll reveal. Tags content blocks inside <main> and fades them
 * up as they scroll into view; list items get a short stagger.
 *
 * - Anything already on screen when the page loads is left alone, so there
 *   is no flash of hidden content.
 * - Uses a data attribute (not a class) so React re-renders never wipe it.
 * - Does nothing for visitors who prefer reduced motion.
 */
const BLOCKS = "main section > div > *, main section > div > div > *";
const ITEMS = "main section ul > li, main section ol > li";
const SKIP = "[aria-roledescription='carousel'] *, .marquee *, nav *, .glow, [data-no-reveal], [data-no-reveal] *";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.reveal = "in";
          io.unobserve(el);
          // Once it has landed, drop the reveal styles so the element's own
          // hover transitions take over again.
          const delay = parseInt(el.style.getPropertyValue("--reveal-delay")) || 0;
          timers.push(window.setTimeout(() => (el.dataset.reveal = "done"), delay + 1000));
        }
      },
      // threshold 0: tall blocks (e.g. long lists) reveal as soon as their top edge is in view.
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    // On the first pass, leave on-screen content alone (no flash on load).
    // After that, newly added content (e.g. filtered results) animates in.
    let firstPass = true;

    const onScreen = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };

    const tag = (el: HTMLElement, delay = 0) => {
      if (el.dataset.reveal || el.matches(SKIP)) return;
      // Inside a block that's already animating: let the parent carry it.
      if (el.parentElement?.closest("[data-reveal='out'], [data-reveal='in'], [data-reveal='done']")) {
        el.dataset.reveal = "skip";
        return;
      }
      // Skip blocks whose job is only layout for lists we stagger separately.
      if (el.matches("ul, ol")) {
        el.dataset.reveal = "skip";
        return;
      }
      if (firstPass && onScreen(el)) {
        el.dataset.reveal = "skip";
        return;
      }
      el.dataset.reveal = "out";
      if (delay) el.style.setProperty("--reveal-delay", `${delay}ms`);
      io.observe(el);
    };

    const scan = () => {
      // Blocks first (document order, so parents before children), then the
      // items of lists that sit directly in a section, one after another.
      document.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => tag(el));
      document.querySelectorAll<HTMLElement>(ITEMS).forEach((li) => {
        const i = Array.prototype.indexOf.call(li.parentElement?.children ?? [], li);
        tag(li, Math.min(i, 5) * 90);
      });
      firstPass = false;
    };

    // Let the new route paint first, then scan; watch for content added later.
    const raf = requestAnimationFrame(scan);
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      io.disconnect();
      timers.forEach(clearTimeout);
      // Never leave anything stuck hidden once we stop watching it.
      document
        .querySelectorAll<HTMLElement>("[data-reveal='out'], [data-reveal='in']")
        .forEach((el) => (el.dataset.reveal = "done"));
    };
  }, [pathname]);

  return null;
}
