import { useEffect, useRef } from "react";

/**
 * Two finishing touches, mounted once in __root:
 *
 * - LuxCursor: on a laptop/desktop mouse, a small dot follows the pointer
 *   exactly and a thin ring trails it. Over links and buttons the ring opens
 *   up; over a product card it shows "View". Text fields keep the normal
 *   caret. Off under prefers-reduced-motion and on touch screens.
 * - ScrollProgress: a hairline along the very top of the window that fills
 *   with gold as the page is read.
 */

const INTERACTIVE = "a, button, [role='button'], summary, label, select, [data-cursor]";
/** Controls that win over a card’s "View", e.g. Add to cart. */
const CONTROL = "button, [role='button'], select, summary, label";
const TEXT =
  "input:not([type='checkbox']):not([type='radio']):not([type='range']), textarea, [contenteditable='true']";
const VIEW = ".sr-card, .hm-tiles > *, [data-cursor='view']";

export function LuxCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;

    const root = document.documentElement;
    root.classList.add("lux-cursor-on");
    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let frame = 0;
    let seen = false;

    const tick = () => {
      // the ring eases toward the pointer; the dot is exact
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(tick) : 0;
    };

    const setMode = (t: Element | null) => {
      const mode = t?.closest(TEXT)
        ? "text"
        : t?.closest(CONTROL) // a button inside a card is still a button
          ? "link"
          : // "View" only over a link that opens a watch or collection, never
            // over a card that is just a panel (reviews, timeline)
            t?.closest("a[href]")?.closest(VIEW)
            ? "view"
            : t?.closest(INTERACTIVE)
              ? "link"
              : "";
      if (r.dataset["mode"] !== mode) r.dataset["mode"] = mode;
    };
    // after a click the page under a still pointer can change (a pop-up opens,
    // a menu closes): look again at what is under it now
    const recheck = () => {
      if (seen) window.setTimeout(() => setMode(document.elementFromPoint(x, y)), 60);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        rx = x;
        ry = y;
        root.classList.add("lux-cursor-seen");
      }
      setMode(e.target instanceof Element ? e.target : null);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onDown = () => r.classList.add("is-down");
    const onUp = () => {
      r.classList.remove("is-down");
      recheck();
    };
    const onLeave = () => root.classList.remove("lux-cursor-seen");
    const onEnter = () => seen && root.classList.add("lux-cursor-seen");

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("focusin", recheck);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerenter", onEnter);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("focusin", recheck);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerenter", onEnter);
      root.classList.remove("lux-cursor-on", "lux-cursor-seen");
    };
  }, []);

  return (
    <>
      <div ref={dot} aria-hidden="true" className="lux-dot" />
      <div ref={ring} aria-hidden="true" className="lux-ring">
        <span>View</span>
      </div>
    </>
  );
}

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return <div ref={bar} aria-hidden="true" className="lux-progress" />;
}
