import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Site-wide scroll motion, mounted once in __root.
 *
 * After every page change it looks through <main> and the footer for content
 * blocks that are still below the screen and do not animate already, and lets
 * each one rise and fade in as it scrolls up into view (siblings one after
 * another). Photos in cropped frames also settle from a slight zoom. Every
 * effect stays inside the element's own box, so nothing gets wider than the
 * screen.
 *
 * Nothing runs under prefers-reduced-motion. Add data-no-anim to opt a block
 * (and its contents) out.
 */

const BLOCKS = [
  "h1",
  "h2",
  "h3",
  "p",
  "li",
  "figure",
  "form",
  "aside",
  "table",
  "dl",
  "details",
  "blockquote",
  "img",
  "video",
  ".sr-card",
].join(",");

/** Anything inside these already animates (or must not move). */
const SKIP_INSIDE = [
  ".pr-in",
  ".pr-in-stagger",
  "[data-shown]",
  "[data-no-anim]",
  "[role='dialog']",
  "header",
  "nav",
  ".ax",
  "[class*='cv-']",
].join(",");

export function ScrollMotion() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const firstPage = useRef(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // a soft fade between pages (not on the first load, which has its own intro)
    if (firstPage.current) firstPage.current = false;
    else
      document.querySelector("main")?.animate(
        [
          { opacity: 0, translate: "0 10px" },
          { opacity: 1, translate: "0 0" },
        ],
        {
          duration: 450,
          easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
        },
      );

    type Kind = "rise" | "fade" | "zoom";
    const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
    /** Waiting blocks, each held invisible by a "hide" animation. */
    let pending: { el: HTMLElement; kind: Kind; hide: Animation }[] = [];
    let frame = 0;

    const show = (el: HTMLElement, kind: Kind, delay: number) => {
      const timing = { duration: 900, delay, easing: EASE, fill: "backwards" as const };
      el.animate(
        kind === "rise"
          ? // 3D: blocks swing up from a backward lean as they rise into view
            { opacity: [0, 1], translate: ["0 28px", "0 0"], rotate: ["x 18deg", "x 0deg"] }
          : { opacity: [0, 1] },
        timing,
      );
      if (kind === "zoom") el.animate({ scale: [1.08, 1] }, { ...timing, duration: 1600 });
    };

    const reveal = () => {
      frame = 0;
      const vh = window.innerHeight;
      // at the end of the page everything left is shown, even if it sits low
      const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      const order = new Map<Element | null, number>();
      pending = pending.filter((item) => {
        if (!item.el.isConnected) return false;
        if (!atEnd && item.el.getBoundingClientRect().top >= vh * 0.92) return true;
        // siblings that arrive together come in one after another
        const i = order.get(item.el.parentElement) ?? 0;
        order.set(item.el.parentElement, i + 1);
        item.hide.cancel();
        show(item.el, item.kind, Math.min(i, 6) * 80);
        return false;
      });
      if (!pending.length) stop();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(reveal);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };

    // Uses the Web Animations API only: no class or style is written into the
    // page, so this can never disturb React (hydration) or an element's own
    // transforms and hover transitions.
    const scan = () => {
      const roots = [document.querySelector("main"), document.querySelector("footer")];
      const vh = window.innerHeight;
      for (const root of roots) {
        if (!root) continue;
        for (const el of root.querySelectorAll<HTMLElement>(BLOCKS)) {
          if (el.closest(SKIP_INSIDE)) continue;
          // only the outermost block animates, not the text inside a card too
          const outer = el.parentElement?.closest(BLOCKS);
          if (outer && root.contains(outer)) continue;
          const r = el.getBoundingClientRect();
          if (r.height === 0 || r.top < vh) continue; // hidden, or already on screen
          const cs = getComputedStyle(el);
          if (cs.animationName !== "none" || cs.position === "fixed" || cs.position === "sticky")
            continue;
          let kind: Kind = "rise";
          if (el.tagName === "IMG" || el.tagName === "VIDEO") {
            // zoom only where the frame clips it, so it can never spill out
            const frameStyle = el.parentElement && getComputedStyle(el.parentElement);
            kind =
              frameStyle && frameStyle.overflow !== "visible" && !el.style.scale ? "zoom" : "fade";
          }
          const hide = el.animate({ opacity: [0, 0] }, { duration: 1, fill: "forwards" });
          pending.push({ el, kind, hide });
        }
      }
      if (pending.length) {
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        onScroll();
      }
    };

    // let the new page lay out first
    const t = window.setTimeout(scan, 150);
    return () => {
      window.clearTimeout(t);
      stop();
      if (frame) cancelAnimationFrame(frame);
      // anything not yet shown on the page being left must not stay hidden
      for (const item of pending) item.hide.cancel();
      pending = [];
    };
  }, [pathname]);

  return null;
}
