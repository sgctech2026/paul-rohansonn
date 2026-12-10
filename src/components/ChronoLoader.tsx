/**
 * Intro loader: a chronograph seconds track with a red sweeping hand.
 * Pure CSS timing — it fades itself out after one sweep, so it can never
 * get stuck over the page if JavaScript fails. Only appears on full page
 * loads (client-side navigation keeps the root mounted).
 */
const MARKS = Array.from({ length: 60 }, (_, i) => i);
const NUMBERS = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];

/**
 * Round trig results to 2 decimals. Math.sin/cos can differ in the last
 * digit between the server's JS engine and the browser's, and an unrounded
 * coordinate then fails React hydration ("attributes didn't match").
 */
const r2 = (n: number) => Math.round(n * 100) / 100;

export function ChronoLoader() {
  return (
    <div className="sr-loader" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="h-[220px] w-[220px] md:h-[300px] md:w-[300px]">
        {MARKS.map((i) => {
          const major = i % 5 === 0;
          const a = (i / 60) * Math.PI * 2;
          const r1 = major ? 78 : 81;
          const rOuter = 85;
          return (
            <line
              key={i}
              x1={r2(100 + Math.sin(a) * r1)}
              y1={r2(100 - Math.cos(a) * r1)}
              x2={r2(100 + Math.sin(a) * rOuter)}
              y2={r2(100 - Math.cos(a) * rOuter)}
              stroke="rgba(255,255,255,0.7)"
              strokeWidth={major ? 1.2 : 0.5}
            />
          );
        })}
        {NUMBERS.map((n) => {
          const a = (n / 60) * Math.PI * 2;
          return (
            <text
              key={n}
              x={r2(100 + Math.sin(a) * 68)}
              y={r2(100 - Math.cos(a) * 68 + 2.5)}
              textAnchor="middle"
              fontSize="7"
              fill="rgba(255,255,255,0.55)"
              fontFamily="Inter, sans-serif"
            >
              {n}
            </text>
          );
        })}
        <g className="sr-loader-hand">
          <line
            x1="100"
            y1="118"
            x2="100"
            y2="22"
            stroke="#e5484d"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="100" cy="124" r="4" fill="none" stroke="#e5484d" strokeWidth="1.2" />
        </g>
        <circle cx="100" cy="100" r="3.2" fill="#e5484d" />
      </svg>
    </div>
  );
}
