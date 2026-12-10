import { useEffect, useRef, type CSSProperties } from "react";
import type { ExplodedView } from "@/data/images";

/**
 * Animated exploded view.
 *
 * The artwork is one flat image, so each part is drawn as a horizontal slice
 * of it (clip-path), and its label as a second slice to the right. As the
 * figure scrolls up the screen, a progress value --p runs 0 → 1:
 *   0  the parts are pulled together towards the middle (the watch assembled),
 *      labels hidden;
 *   1  every slice is back at its own place, which is exactly the original
 *      image, and the labels have faded in one after another.
 * Slices blend with "lighten" so their dark backgrounds never hide each other
 * while they overlap. With prefers-reduced-motion the figure stays exploded.
 */
/**
 * A part's slice: its own rows, and everything left of its label. While the
 * parts move, the slice's top, bottom and right edges fade inwards
 * ((1 - p) × 7% / 6%), so the artwork's background melts into the page instead
 * of showing as boxes, and nothing outside the slice (such as the next label's
 * line) is ever drawn. At p = 1 the edges are hard and the frame is the exact
 * artwork.
 */
function partStyle(top: string, bottom: string, right: string): CSSProperties {
  const fy = "calc((1 - var(--p)) * 7%)";
  const fx = "calc((1 - var(--p)) * 6%)";
  const rows = `linear-gradient(180deg, transparent ${top}, #000 calc(${top} + ${fy}), #000 calc(${bottom} - ${fy}), transparent ${bottom})`;
  const cols = `linear-gradient(90deg, #000 calc(100% - ${right} - ${fx}), transparent calc(100% - ${right}))`;
  const mask = `${rows}, ${cols}`;
  return {
    clipPath: `inset(${top} ${right} calc(100% - ${bottom}) 0)`,
    WebkitMaskImage: mask,
    maskImage: mask,
    WebkitMaskComposite: "source-in",
    maskComposite: "intersect",
  };
}

export function AnatomyExplode({ view, alt }: { view: ExplodedView; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts as the figure comes up from the bottom of the screen and is
      // fully apart, labels and all, before it reaches the middle
      const mid = r.top + r.height / 2;
      const p = (vh * 1.1 - mid) / (vh * 0.45);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const { width: W, height: H, parts } = view;
  const centre = H * 0.5;
  const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(3)}%`;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={alt}
      className="ax"
      style={
        {
          aspectRatio: `${W} / ${H}`,
          ["--p" as string]: 0,
          ["--ar" as string]: (W / H).toFixed(4),
        } as CSSProperties
      }
    >
      {parts.map((part, i) => {
        const mid = (part.top + part.bottom) / 2;
        // how far this part travels to reach the assembled position (in % of the figure height)
        const shift = ((centre - mid) / H) * 100 * 0.62;
        const vars = {
          "--shift": `${shift.toFixed(3)}%`,
          "--delay": (0.45 + i * 0.07).toFixed(2),
        } as CSSProperties;
        return (
          <div key={part.name} className="ax-layer" style={{ ...vars, zIndex: parts.length - i }}>
            <img
              src={view.src}
              alt=""
              aria-hidden="true"
              width={W}
              height={H}
              draggable={false}
              className="ax-part"
              style={partStyle(pct(part.top, H), pct(part.bottom, H), pct(W - part.labelX, W))}
            />
            <img
              src={view.src}
              alt=""
              aria-hidden="true"
              width={W}
              height={H}
              draggable={false}
              className="ax-label"
              style={{
                clipPath: `inset(${pct(part.labelTop ?? part.top, H)} 0 ${pct(H - (part.labelBottom ?? part.bottom), H)} ${pct(part.labelX, W)})`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
