import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { CSSProperties } from "react";
import { HOME } from "@/content/home";
import { IMG } from "@/data/images";
import { TEMP } from "@/data/temp-images";
import { useReveal } from "@/hooks/use-reveal";
import { Pill } from "@/components/showroom";
import { cn } from "@/lib/utils";

/**
 * The lower home-page sections: Materials, On the wrist, Limited edition
 * and the final call to action. Real photography only.
 */

const heading =
  "font-display uppercase !leading-[0.98] text-pure-white text-[30px] md:text-[38px] lg:text-[44px]";

/* ── Materials: watchmaker's-loupe close-ups ─────────────────────── */

/**
 * A loupe is a round macro crop of one of the 6K (3:2) photographs.
 * `at` is the point to centre on (fractions of the photo), `zoom` how many
 * times taller than the loupe the photo is drawn.
 */
type Loupe = {
  src: string;
  at: [x: number, y: number];
  zoom: number;
  boost?: number;
  /** width / height of the photo (the studio photos are square) */
  aspect?: number;
};

const LOUPES: Loupe[] = [
  { src: "/images/material-crystal.webp", at: [0.5, 0.5], zoom: 1.34, aspect: 1.5 }, // sapphire crystal over the dial (dedicated close-up)
  { src: IMG.crescHyde, at: [0.7, 0.4], zoom: 5, aspect: 1 }, // polished steel case + crown
  { src: "/images/material-movement.webp", at: [0.5, 0.49], zoom: 1.34, aspect: 1.5 }, // the movement: bridges, rubies and balance wheel (dedicated close-up)
  { src: "/images/material-straps.webp", at: [0.5, 0.5], zoom: 1.08, aspect: 1 }, // leather strap and rubber strap with quick-release bars (dedicated close-up)
];

function loupeStyle({ src, at: [x, y], zoom, boost, aspect = 3 / 2 }: Loupe): CSSProperties {
  const sx = zoom * aspect; // photo width, in loupe widths
  const sy = zoom; // photo height, in loupe heights
  // background-position p% aligns the p% point of the image with the p% point of the box
  const pos = (c: number, s: number) => (((c * s - 0.5) / (s - 1)) * 100).toFixed(2);
  return {
    backgroundImage: `url("${src}")`,
    backgroundSize: `${(sx * 100).toFixed(0)}% ${(sy * 100).toFixed(0)}%`,
    backgroundPosition: `${pos(x, sx)}% ${pos(y, sy)}%`,
    // lifts detail out of very dark areas (black leather, rubber)
    ...(boost ? { filter: `brightness(${boost}) contrast(1.08)` } : {}),
  };
}

export function Materials() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section id="materials" aria-labelledby="materials-h" className="bg-obsidian py-16 lg:py-24">
      <div className="pr-shell">
        <div ref={ref} data-shown={shown} className="pr-in">
          <h2 id="materials-h" style={{ fontWeight: 800 }} className={heading}>
            {HOME.materials.heading}
          </h2>
          <ul className="hm-materials ph-rail pr-in-stagger mt-12 grid grid-cols-4 gap-x-3 gap-y-12 md:gap-x-6 lg:gap-x-10">
            {HOME.materials.captions.map((item, i) => {
              const loupe = LOUPES[i % LOUPES.length]!;
              return (
                <li
                  key={item.caption}
                  className="hm-material flex flex-col items-center text-center"
                >
                  <div className="hm-loupe" aria-hidden="true">
                    <div className="hm-loupe-img" style={loupeStyle(loupe)} />
                  </div>
                  <h3 className="mt-7 font-display text-[15px] font-700 uppercase tracking-[0.06em] text-pure-white md:text-[16px]">
                    {item.caption}
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-[30ch] text-[13.5px] leading-[1.65] text-silver">
                    {item.body}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── On the wrist: three staggered photographs ───────────────────── */

/**
 * Crop window on a square brand poster (see FeaturedWatch for the idea):
 * x, y = top-left corner, w = width, all as fractions of the poster. The
 * windows keep the printed logo and model name out of frame.
 */
type Crop = { x: number; y: number; w: number };

const TILE_ASPECT = 4 / 5;

function posterStyle({ x, y, w }: Crop): CSSProperties {
  const scale = 1 / w;
  return {
    width: `${(scale * 100).toFixed(2)}%`,
    left: `${(-x * scale * 100).toFixed(2)}%`,
    top: `${(-y * scale * TILE_ASPECT * 100).toFixed(2)}%`,
  };
}

const WORN: { src: string; alt: string; crop: Crop; offset: string }[] = [
  {
    src: IMG.odaAuryn,
    alt: "ODA Auryn",
    crop: { x: 0.2, y: 0.16, w: 0.56 },
    offset: "",
  },
  {
    // local photo (the Echelon Amber poster is on the external server, which is down)
    src: IMG.crescRoss,
    alt: "Cresc Ross",
    crop: { x: 0.24, y: 0.16, w: 0.56 },
    offset: "mt-8 lg:mt-14",
  },
  {
    src: IMG.echelonDusk,
    alt: "Echelon Dusk",
    crop: { x: 0.24, y: 0.14, w: 0.58 },
    offset: "mt-16 lg:mt-28",
  },
];

export function OnTheWrist() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section
      id="on-the-wrist"
      aria-labelledby="worn-h"
      className="overflow-hidden bg-obsidian py-16 lg:py-24"
    >
      <div className="pr-shell">
        <div
          ref={ref}
          data-shown={shown}
          className="hm-worn-grid pr-in grid grid-cols-12 items-start gap-3 md:gap-8 lg:gap-12"
        >
          <div className="col-span-5 lg:sticky lg:top-32 lg:col-span-4">
            <h2 id="worn-h" style={{ fontWeight: 800 }} className={heading}>
              {HOME.onTheWrist.heading}
            </h2>
            <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.65] text-silver">
              {HOME.onTheWrist.body}
            </p>
            <Link to="/shop" className="sr-btn mt-8">
              {HOME.onTheWrist.cta}
              <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="pr-in-stagger col-span-7 grid grid-cols-3 gap-1.5 md:gap-5 lg:col-span-8">
            {WORN.map((tile) => (
              <div key={tile.src} className={cn("hm-worn", tile.offset)}>
                <img
                  src={tile.src}
                  alt={tile.alt}
                  loading="lazy"
                  decoding="async"
                  style={posterStyle(tile.crop)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Limited edition ─────────────────────────────────────────────── */

/** Unfinished copy is written in the content file as "[like this]" — never show it. */
const isPlaceholder = (text: string) => /^\s*\[.*\]\s*$/.test(text);

export function LimitedEdition() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const { heading: title, body, availability, cta } = HOME.limited;
  return (
    <section id="limited-edition" aria-labelledby="limited-h" className="hm-limited">
      {/* Same light-streak photograph as the heritage band, mirrored and
          toned gold so the two sections don't read as one image twice. */}
      <img src={TEMP.heroBg} alt="" aria-hidden="true" loading="lazy" className="hm-limited-bg" />
      <div aria-hidden="true" className="hm-limited-shade" />
      <div className="pr-shell relative">
        <div
          ref={ref}
          data-shown={shown}
          className="pr-in flex min-h-[420px] flex-col justify-center py-16 lg:ml-auto lg:min-h-[500px] lg:max-w-[540px]"
        >
          <Pill tone="accent" className="self-start">
            Limited edition
          </Pill>
          <h2 id="limited-h" style={{ fontWeight: 800 }} className={cn(heading, "mt-5")}>
            {title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.65] text-platinum/85">{body}</p>
          {!isPlaceholder(availability) && (
            <p className="mt-4 text-[13px] uppercase tracking-[0.14em] text-[var(--sr-accent)]">
              {availability}
            </p>
          )}
          <Link to="/shop" className="sr-btn mt-8 self-start">
            {cta}
            <ChevronRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Final call to action ────────────────────────────────────────── */

export function FinalCta() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section id="final-cta" aria-labelledby="final-h" className="hm-final">
      <div aria-hidden="true" className="hm-final-glow" />
      {/* decorative outlined wordmark drifting behind the copy */}
      <div aria-hidden="true" className="hm-marquee">
        <div>
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i}>Paul Rohanson</span>
          ))}
        </div>
      </div>
      <div className="pr-shell relative">
        <div ref={ref} data-shown={shown} className="pr-in mx-auto max-w-[760px] text-center">
          <h2
            id="final-h"
            style={{ fontWeight: 800 }}
            className="font-display text-[36px] uppercase !leading-[0.98] text-pure-white md:text-[52px] lg:text-[64px]"
          >
            {HOME.finalCta.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-[15.5px] leading-[1.65] text-silver">
            {HOME.finalCta.body}
          </p>
          <Link to="/shop" className="sr-btn mt-9 h-11 px-7">
            {HOME.finalCta.cta}
            <ChevronRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
