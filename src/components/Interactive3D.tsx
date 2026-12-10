import { useEffect } from "react";

/**
 * Site-wide 3D interaction, mounted once in __root.
 *
 * - Cards, photos and panels tilt toward the pointer in 3D, with a soft light
 *   glare that follows it, and settle back when the pointer leaves.
 * - Buttons lean a few pixels toward the pointer ("magnetic").
 *
 * One delegated listener on the document, so it works on every page and on
 * content that appears later. It only writes the individual `rotate` and
 * `translate` properties (never `transform`), so elements keep their own hover
 * transforms. Laptop/desktop only (a real hover pointer); nothing runs under
 * prefers-reduced-motion. Add data-no-tilt to opt an element out.
 */

const TILT = [
  ".sr-card",
  ".hm-tiles > *",
  ".hm-material",
  ".hm-worn",
  ".cr-callout",
  ".ab-photo",
  ".cl-photo",
  ".ws-card",
  ".low-card",
  ".sr-panel",
  ".hb-frame:not(.hh-frame)",
  ".shb-frame",
  "[data-tilt]",
].join(",");

const MAGNET = [".sr-btn", ".sr-btn-ghost", ".pr-btn", ".shb-btn", ".sr-round", ".con-btn"].join(
  ",",
);

/** Inside these the page already runs its own 3D, or nothing should move. */
const SKIP = "[data-no-tilt], .abw, .hh, [class*='cv-'], header, [role='dialog']";

const EASE_BACK =
  "rotate 0.6s cubic-bezier(0.2, 0.7, 0.2, 1), translate 0.5s cubic-bezier(0.2, 0.7, 0.2, 1)";
const EASE_TRACK = "rotate 0.12s linear, translate 0.18s linear";

export function Interactive3D() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let tilted: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;
    /** Each element's own transition, read once before this adds to it. */
    const base = new WeakMap<HTMLElement, string>();
    const withEase = (el: HTMLElement, ease: string) => {
      if (!base.has(el)) {
        const own = getComputedStyle(el).transition;
        base.set(el, own && own !== "all 0s ease 0s" && !/^all 0s/.test(own) ? own : "");
      }
      el.style.transition = [base.get(el), ease].filter(Boolean).join(", ");
    };

    const glareOf = (el: HTMLElement) => {
      let g = el.querySelector<HTMLElement>(":scope > .pr-glare");
      if (!g) {
        if (getComputedStyle(el).position === "static") el.style.position = "relative";
        g = document.createElement("span");
        g.className = "pr-glare";
        g.setAttribute("aria-hidden", "true");
        el.appendChild(g);
      }
      return g;
    };

    const enterTilt = (el: HTMLElement) => {
      // the parent gives the depth; its vanishing point sits on this element's centre
      const parent = el.parentElement;
      if (parent) {
        const cs = getComputedStyle(parent);
        if (cs.perspective === "none" || parent.dataset["prPersp"]) {
          const pr = parent.getBoundingClientRect();
          const r = el.getBoundingClientRect();
          parent.dataset["prPersp"] = "1";
          parent.style.perspective = `${Math.max(900, r.width * 3)}px`;
          parent.style.perspectiveOrigin = `${r.left - pr.left + r.width / 2}px ${r.top - pr.top + r.height / 2}px`;
        }
      }
      withEase(el, EASE_TRACK);
      el.style.willChange = "rotate";
      glareOf(el).style.opacity = "1";
    };

    const leaveTilt = (el: HTMLElement) => {
      withEase(el, EASE_BACK);
      el.style.rotate = "";
      el.style.willChange = "";
      const g = el.querySelector<HTMLElement>(":scope > .pr-glare");
      if (g) g.style.opacity = "0";
    };

    const leaveMagnet = (el: HTMLElement) => {
      withEase(el, EASE_BACK);
      el.style.translate = "";
    };

    const update = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;
      const skip = target?.closest(SKIP);

      // tilt
      const t = skip ? null : (target?.closest<HTMLElement>(TILT) ?? null);
      if (t !== tilted) {
        if (tilted) leaveTilt(tilted);
        tilted = t;
        if (t) enterTilt(t);
      }
      if (tilted) {
        const r = tilted.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        // big frames lean less than small cards
        const max = Math.max(2, Math.min(9, 2600 / Math.max(r.width, r.height)));
        const len = Math.hypot(x, y);
        if (len > 0.001) {
          tilted.style.rotate = `${(-y / len).toFixed(3)} ${(x / len).toFixed(3)} 0 ${(len * 2 * max).toFixed(2)}deg`;
        }
        const g = tilted.querySelector<HTMLElement>(":scope > .pr-glare");
        if (g) {
          g.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
          g.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
        }
      }

      // magnetic buttons
      const m = target?.closest<HTMLElement>(MAGNET) ?? null;
      if (m !== magnet) {
        if (magnet) leaveMagnet(magnet);
        magnet = m;
        if (m) withEase(m, EASE_TRACK);
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        magnet.style.translate = `${(dx * 10).toFixed(1)}px ${(dy * 8).toFixed(1)}px`;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      if (tilted) leaveTilt(tilted);
      if (magnet) leaveMagnet(magnet);
      tilted = magnet = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
  }, []);

  return null;
}
