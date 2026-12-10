import { useCallback, useEffect, useRef, type RefObject } from "react";

/**
 * Keeps a horizontal scroller gliding to the left without stopping — a
 * continuous loop. The scroller must hold its items twice in a row (`count`
 * is how many items one set has): once the first set has gone by, the
 * position jumps back by exactly one set, which looks identical, so the
 * motion never ends and never rewinds.
 *
 * It waits while the mouse is over the row, while something in it has
 * keyboard focus, while a finger is on it (and a moment after), when it is
 * off screen or the tab is hidden. Visitors can still swipe or scroll it by
 * hand; it carries on from wherever they leave it. Under reduced motion it
 * does not move by itself.
 *
 * `hold(ms)` pauses it for a while, e.g. while an arrow button animates.
 */
export function useMarquee(
  ref: RefObject<HTMLElement | null>,
  count: number,
  speed = 36, // px per second
) {
  const holdUntil = useRef(0);
  const hold = useCallback((ms = 1500) => {
    holdUntil.current = Math.max(holdUntil.current, performance.now() + ms);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const setWidth = () => {
      const a = el.children[0] as HTMLElement | undefined;
      const b = el.children[count] as HTMLElement | undefined;
      return a && b ? b.offsetLeft - a.offsetLeft : 0;
    };

    let pos = el.scrollLeft;
    let last = performance.now();
    let frame = 0;
    let hover = false;
    let touching = false;
    let visible = false;

    const io = new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hover = true;
    };
    const onLeave = () => (hover = false);
    const onTouchStart = () => (touching = true);
    const onTouchEnd = () => {
      touching = false;
      hold(2500);
    };
    const onWheel = () => hold(2500);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("wheel", onWheel, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const w = setWidth();
      const busy =
        hover ||
        touching ||
        !visible ||
        document.hidden ||
        now < holdUntil.current ||
        !!el.querySelector(":focus-visible") ||
        el.matches(":focus-visible");
      if (busy) {
        // someone (or an arrow) moved it: carry on from there
        pos = el.scrollLeft;
        if (w > 0 && !touching && now >= holdUntil.current && pos >= w) {
          pos -= w;
          el.scrollLeft = pos;
        }
      } else if (w > 0) {
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        pos += speed * dt;
        if (pos >= w) pos -= w;
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("wheel", onWheel);
    };
  }, [ref, count, speed, hold]);

  return { hold };
}
