import { useEffect, useRef, useState } from "react";
import { IMG } from "@/data/images";

/** Transparent cut-out on the external image server; falls back to the local photo. */
const CUTOUT = "https://paulrohanson.b-cdn.net/Home/transparentbgviolet.webp";

/**
 * About hero: the looping outlined "Paul Rohanson" band (bold Archivo) with the
 * watch standing in the middle — a 3D stage: the watch tilts with the pointer,
 * casts a floor shadow, and a second outline band passes in front of it.
 * (The PAUL · watch · ROHANSON version is in archive/AboutWordmarkHero.with-stage.tsx.txt;
 * the split hero before it is AboutSplitHero.tsx.)
 */

export function AboutWordmarkHero({
  heading,
  primary,
  secondary,
}: {
  heading: string;
  body: string;
  primary: { label: string; to: "/shop" };
  secondary: { label: string; to: "/heritage" };
}) {
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // the cut-out may already have failed before the page finished loading
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  // 3D: the watch tilts toward the pointer and the bands drift the other way
  const stage = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section ref={stage} aria-labelledby="about-h" className="abw">
      {/* 3D stage: a name band behind the watch, the watch, a band in front */}
      <div className="abw-close">
        <div aria-hidden="true" className="hm-marquee">
          <div>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>Paul Rohanson</span>
            ))}
          </div>
        </div>
        <div className="abw-watch">
          <div aria-hidden="true" className="abw-floor" />
          <img
            ref={img}
            src={failed ? IMG.odaAethereum : CUTOUT}
            onError={() => setFailed(true)}
            alt="ODA Aethereum"
            loading="eager"
            fetchPriority="high"
            className={failed ? "abw-photo" : undefined}
          />
        </div>
        {/* a second, outline-only band passing in front of the watch, the other way */}
        <div aria-hidden="true" className="hm-marquee abw-front">
          <div>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>Paul Rohanson</span>
            ))}
          </div>
        </div>
        <div className="pr-shell">
          <div className="abw-copy">
            {/* the page heading stays for search engines and screen readers only */}
            <h1 id="about-h" className="sr-only">
              About Paul Rohanson — {heading}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
