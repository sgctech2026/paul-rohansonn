import type { CSSProperties } from "react";
import { HOME } from "@/content/home";
import { TEMP } from "@/data/temp-images";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

/**
 * "Built for the moment" — zig-zag editorial layout (after the supplied
 * reference): heading top-left, then alternating rows of copy and a
 * product photograph — text left / photo right, then photo left / text
 * right. No cards or frames: the photographs are feathered into the page
 * background so they sit on the dark ground the way the reference's
 * cut-outs sit on white.
 *
 * The points are paired two to a row so the copy block carries the same
 * visual weight as the photograph beside it.
 */

type Photo = {
  src: string;
  alt: string;
  /**
   * Where the watch sits in the frame (% from left, % from top). The
   * spotlight falloff and the hover zoom are both centred on this point.
   */
  focus: [x: string, y: string];
};

/** Real photographs, one per row. Neither is used elsewhere on the home page. */
const PHOTOS: Photo[] = [
  { src: TEMP.landscape2, alt: "Echelon in its presentation box", focus: ["53%", "54%"] },
  { src: TEMP.landscape1, alt: "ODA Obsidian in its presentation box", focus: ["52%", "57%"] },
];

const PER_ROW = 2;

type Point = (typeof HOME.brandPromise.items)[number];

function Row({
  points,
  startIndex,
  photo,
  flip,
}: {
  points: Point[];
  /** Zero-based index of the first point in this row. */
  startIndex: number;
  photo: Photo;
  /** true → photo on the left, copy on the right. */
  flip: boolean;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-shown={shown}
      className="bp4-row grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-6"
    >
      <ol
        start={startIndex + 1}
        className={cn(
          "bp4-text space-y-9 md:col-span-6 lg:col-span-5",
          flip ? "md:order-2 md:col-start-7" : "md:col-start-1",
        )}
      >
        {points.map((point, i) => (
          <li key={point.heading}>
            <div className="flex items-center gap-3">
              <span className="bp4-num">{String(startIndex + i + 1).padStart(2, "0")}</span>
              <span aria-hidden="true" className="bp4-rule" />
            </div>
            <h3 className="bp4-title">{point.heading}</h3>
            <p className="bp4-body">{point.body}</p>
          </li>
        ))}
      </ol>

      <div
        className={cn(
          // capped when stacked so it never balloons on large phones
          "bp4-photo w-full max-w-[480px] md:max-w-none md:col-span-5",
          flip ? "md:order-1 md:col-start-1" : "md:col-start-8",
        )}
        style={
          {
            "--from": flip ? "-32px" : "32px",
            "--fx": photo.focus[0],
            "--fy": photo.focus[1],
          } as CSSProperties
        }
      >
        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

export function BrandPromise() {
  const items = HOME.brandPromise.items;
  const words = HOME.brandPromise.heading.split(" ");

  const rows: Point[][] = [];
  for (let i = 0; i < items.length; i += PER_ROW) rows.push(items.slice(i, i + PER_ROW));

  return (
    <section
      id="brand-promise"
      aria-labelledby="brand-promise-h"
      className="relative overflow-hidden bg-obsidian py-16 lg:py-20"
    >
      <div className="pr-shell">
        <div className="mx-auto max-w-[1080px]">
          <h2
            id="brand-promise-h"
            style={{ fontWeight: 800 }}
            className="font-display text-[28px] uppercase !leading-[0.98] text-pure-white md:text-[34px] lg:text-[40px]"
          >
            {words.slice(0, -1).join(" ")}
            <br />
            {words.slice(-1)}
          </h2>

          <div className="mt-10 space-y-14 lg:mt-14 lg:space-y-16">
            {rows.map((points, r) => (
              <Row
                key={points[0]?.heading ?? r}
                points={points}
                startIndex={r * PER_ROW}
                photo={PHOTOS[r % PHOTOS.length]!}
                flip={r % 2 === 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
