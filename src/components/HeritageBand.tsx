import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { HOME } from "@/content/home";
import { useReveal } from "@/hooks/use-reveal";

/**
 * "Rooted in performance" — cinematic motorsport band. Real light-streak
 * photograph with a slow drift, animated speed lines, and the arc of a
 * chronograph tachymeter bezel (the scale racing chronographs use to
 * read speed) with a red hand sweeping it like a rev needle.
 */

/** Local photo, dimmed (the light-streak background on the external server is down). */

/** Tachymeter: speed = 3600 / seconds. */
const TACHY = [500, 400, 300, 250, 200, 180, 160, 140, 120, 110, 100];
/** Screen angle (deg, clockwise from 12 o'clock) for an elapsed time. */
const angleFor = (seconds: number) => seconds * 6 + 150;

const CX = 610;
const CY = 300;
const R = 230;

/**
 * Point on the ring, rounded to 2 decimals. Math.sin/cos can differ in the
 * last digit between the server's JS engine and the browser's, and an
 * unrounded coordinate then fails React hydration.
 */
const pt = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return {
    x: Math.round((CX + Math.sin(a) * r) * 100) / 100,
    y: Math.round((CY - Math.cos(a) * r) * 100) / 100,
  };
};

export function Tachymeter() {
  const ticks = Array.from({ length: 60 * 4 }, (_, i) => i / 4); // quarter seconds
  return (
    <svg
      viewBox="0 0 600 600"
      preserveAspectRatio="xMaxYMid meet"
      className="hb-tachy"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hb-ring" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle
        cx={CX}
        cy={CY}
        r={R + 18}
        fill="none"
        stroke="url(#hb-ring)"
        strokeWidth="1"
        opacity="0.35"
      />
      <circle
        cx={CX}
        cy={CY}
        r={R - 46}
        fill="none"
        stroke="url(#hb-ring)"
        strokeWidth="0.75"
        opacity="0.25"
      />
      {ticks.map((t) => {
        const whole = Number.isInteger(t);
        const five = whole && t % 5 === 0;
        const len = five ? 16 : whole ? 9 : 4;
        const a = angleFor(t);
        const p1 = pt(a, R);
        const p2 = pt(a, R - len);
        return (
          <line
            key={t}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke="#fff"
            strokeOpacity={five ? 0.75 : whole ? 0.45 : 0.22}
            strokeWidth={five ? 1.4 : 0.8}
          />
        );
      })}
      {TACHY.map((v) => {
        const a = angleFor(3600 / v);
        const p = pt(a, R - 32);
        return (
          <text
            key={v}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`rotate(${a - 270} ${p.x} ${p.y})`}
            fontSize="13"
            fontFamily="Inter, sans-serif"
            fontWeight="600"
            letterSpacing="0.04em"
            fill="#fff"
            fillOpacity="0.8"
          >
            {v}
          </text>
        );
      })}
      {(() => {
        const p = pt(angleFor(16), R - 66);
        return (
          <text
            x={p.x}
            y={p.y}
            textAnchor="middle"
            transform={`rotate(${angleFor(16) - 270} ${p.x} ${p.y})`}
            fontSize="10"
            letterSpacing="0.3em"
            fill="#fff"
            fillOpacity="0.45"
          >
            TACHYMETER
          </text>
        );
      })()}
      {/* sweeping chronograph hand */}
      <g className="hb-needle" style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <line
          x1={CX}
          y1={CY}
          x2={CX}
          y2={CY - R + 2}
          style={{ stroke: "rgb(var(--lx-hot))" }}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1={CX}
          y1={CY - R + 2}
          x2={CX}
          y2={CY - R + 60}
          style={{ stroke: "rgb(var(--lx-hot))" }}
          strokeWidth="6"
          strokeOpacity="0.25"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function HeritageBand() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section
      id="heritage"
      aria-labelledby="heritage-h"
      className="hb-home bg-obsidian py-10 lg:py-14"
    >
      <div className="pr-shell">
        <div ref={ref} data-shown={shown} className="hb-frame pr-in">
          {/* no photograph: a 3D racing track runs toward the viewer under the copy */}
          <div aria-hidden="true" className="hb-track">
            <div className="hb-track-floor" />
          </div>
          <div aria-hidden="true" className="hb-track-glow" />
          <div aria-hidden="true" className="hb-streaks">
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} style={{ ["--i" as string]: i }} />
            ))}
          </div>
          <Tachymeter />

          <div className="relative z-10 flex h-full max-w-[520px] flex-col justify-center">
            <span aria-hidden="true" className="hb-kicker" />
            <h2
              id="heritage-h"
              style={{ fontWeight: 800 }}
              className="mt-5 font-display text-[32px] uppercase leading-[0.98] text-pure-white md:text-[44px] lg:text-[52px]"
            >
              {HOME.heritage.heading}
            </h2>
            <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.65] text-platinum/80">
              {HOME.heritage.body}
            </p>
            {/* the three things the copy names, as a small instrument row */}
            <ul className="hb-cues" aria-label="Drawn from motorsport">
              {["Engineering", "Movement", "Speed"].map((c, i) => (
                <li key={c}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                to="/heritage"
                className="sr-btn"
                style={{ ["--sr-accent" as string]: "rgb(var(--lx-deep))" }}
              >
                {HOME.heritage.cta}
                <ChevronRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
