import { useId, type ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

/**
 * Small shared pieces for the "showroom" pages (product, collection, about).
 * Styles live under "Product: showroom polish" in styles.css (`pv-` prefix).
 */

/** Wrapper that fades and rises in once it scrolls into view. */
export function Reveal({
  id,
  className,
  children,
}: {
  id?: string | undefined;
  className?: string | undefined;
  children: ReactNode;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div id={id} ref={ref} data-shown={shown} className={cn("pr-in", className)}>
      {children}
    </div>
  );
}

/** "01 — Configure" eyebrow with a fading accent rule. */
export function Eyebrow({ n, label }: { n?: string | undefined; label: string }) {
  return (
    <p className="pv-eyebrow">
      {n && <span className="pv-eyebrow-n">{n}</span>}
      {label}
      <span aria-hidden="true" className="pv-eyebrow-rule" />
    </p>
  );
}

/**
 * Engraved bezel: 60 minute ticks and the reference running around the rim,
 * turning slowly. Ticks are placed with rotate() rather than sin/cos so the
 * server and browser render identical markup (no hydration mismatch).
 */
export function Bezel({ label }: { label: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className="pv-bezel">
      <defs>
        <path id={`bz-${id}`} d="M 200,200 m -168,0 a 168,168 0 1,1 336,0 a 168,168 0 1,1 -336,0" />
      </defs>
      <circle cx="200" cy="200" r="194" className="pv-bezel-rim" />
      <circle cx="200" cy="200" r="150" className="pv-bezel-inner" />
      <g className="pv-bezel-spin">
        {Array.from({ length: 60 }, (_, i) => (
          <line
            key={i}
            x1="200"
            y1="8"
            x2="200"
            y2={i % 5 === 0 ? 26 : 16}
            className={i % 5 === 0 ? "pv-tick pv-tick-major" : "pv-tick"}
            transform={`rotate(${i * 6} 200 200)`}
          />
        ))}
        <text className="pv-bezel-text">
          <textPath href={`#bz-${id}`} startOffset="0">
            {`${label} · ${label} ·`}
          </textPath>
        </text>
      </g>
    </svg>
  );
}

/** Section heading used across the showroom pages (set in the serif by the site type system). */
export const LUXE_HEADING =
  "font-display text-[30px] uppercase !leading-[0.98] text-pure-white md:text-[38px] lg:text-[44px]";
