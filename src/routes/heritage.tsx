import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Droplet, Settings, Watch } from "lucide-react";
import { HERITAGE } from "@/content/heritage";
import { IMG } from "@/data/images";
import { TEMP } from "@/data/temp-images";
import { DEFAULT_TINT } from "@/data/tints";
import { useReveal } from "@/hooks/use-reveal";
import { Ambient, Pill, WatchMotion } from "@/components/showroom";
import { Tachymeter } from "@/components/HeritageBand";
import { PhoneFold } from "@/components/PhoneFold";
import { useMarquee } from "@/hooks/use-marquee";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/heritage")({
  head: () => ({
    meta: [
      { title: "Heritage — Paul Rohanson" },
      { name: "description", content: "The heritage and craft of Paul Rohanson." },
      { property: "og:title", content: "Heritage — Paul Rohanson" },
      { property: "og:description", content: "The heritage and craft of Paul Rohanson." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

/** icons for the three engineering points: case, water, service */
const ENG_ICONS = [Watch, Droplet, Settings];

const BG = "https://paulrohanson.b-cdn.net/Home/bghero.webp";
const CUTOUT = "https://paulrohanson.b-cdn.net/Home/transparentbgviolet.webp";

const display = "font-display uppercase !leading-[0.98] text-pure-white";
const h2Size = "text-[30px] md:text-[38px] lg:text-[44px]";
const W800: CSSProperties = { fontWeight: 800 };

/** Product photographs cropped on the watch (older posters tighter: they carry printed names). */
type Crop = { src: string; pos: string; scale: number };

const EVOLUTION_PHOTOS: Crop[] = [
  { src: IMG.odaObsidian, pos: "52% 48%", scale: 1.4 },
  { src: IMG.odaAuryn, pos: "50% 50%", scale: 1.4 },
  { src: IMG.crescHyde, pos: "53% 50%", scale: 1.4 },
  { src: IMG.echelonDusk, pos: "53% 48%", scale: 1.4 },
  { src: IMG.crescLiszt, pos: "52% 54%", scale: 1.4 },
];

/** Macro crops of the cut-out at each signature element (% of image). */
const SIGNATURE_MACROS = [
  { pos: "27% 20%", scale: 3.2 }, // bezel — screwed bezel edge
  { pos: "76% 55%", scale: 3.6 }, // crown
  { pos: "38% 76%", scale: 3 }, // lug — case into strap
  { pos: "46% 38%", scale: 3.2 }, // dial — rose gold hand tip
];

/**
 * Phone only: "What stays the same" as a four-piece jigsaw of the watch.
 * The pieces start scattered and tilted and slide together as the section
 * scrolls into view; once whole, numbered dots mark the bezel, crown, lug
 * and dial, and each dot or caption highlights its part. Under reduced
 * motion it simply shows the finished picture.
 */
const PIECES = [
  // knobs: TL→right & down, BR→up & left (paths in a 100×100 box)
  { d: "M0 0H50V19A6 6 0 1 1 50 31V50H31A6 6 0 1 1 19 50H0Z", dx: -24, dy: -18, r: -12 },
  { d: "M50 0H100V50H81A6 6 0 1 0 69 50H50V31A6 6 0 1 0 50 19V0Z", dx: 24, dy: -14, r: 10 },
  { d: "M0 50H19A6 6 0 1 0 31 50H50V69A6 6 0 1 0 50 81V100H0Z", dx: -22, dy: 20, r: 9 },
  { d: "M50 50H69A6 6 0 1 1 81 50H100V100H50V81A6 6 0 1 1 50 69Z", dx: 22, dy: 18, r: -10 },
];
const pieceMask = (d: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='${d}' fill='#fff'/></svg>`,
  )}")`;

/** where each detail sits on the cut-out (% of the square) */
const SPOTS = [
  { x: 27, y: 20 },
  { x: 76, y: 55 },
  { x: 38, y: 76 },
  { x: 46, y: 38 },
];

function SignaturePuzzle() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      setDone(true);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the puzzle's top reaches the bottom of the screen, 1 by the time it is centred
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.5 + r.height * 0.5)));
      el.style.setProperty("--p", p.toFixed(3));
      setDone(p >= 0.98);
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

  const items = HERITAGE.signature.items;
  return (
    <div className="pz md:hidden" data-done={done ? "true" : undefined}>
      <div ref={ref} className="pz-board" aria-hidden="true">
        {PIECES.map((pc, i) => (
          <div
            key={i}
            className="pz-piece"
            style={
              {
                "--dx": `${pc.dx}%`,
                "--dy": `${pc.dy}%`,
                "--r": `${pc.r}deg`,
              } as CSSProperties
            }
          >
            <div
              className="pz-img"
              style={{ maskImage: pieceMask(pc.d), WebkitMaskImage: pieceMask(pc.d) }}
            >
              <img src={CUTOUT} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        ))}
        {SPOTS.map((sp, i) => (
          <button
            key={i}
            type="button"
            tabIndex={-1}
            className="pz-spot"
            data-active={active === i ? "true" : undefined}
            style={{ left: `${sp.x}%`, top: `${sp.y}%`, transitionDelay: `${i * 90}ms` }}
            onClick={() => setActive(active === i ? null : i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <ol className="pz-list">
        {items.map((d, i) => (
          <li key={d.caption}>
            <button
              type="button"
              aria-pressed={active === i}
              data-active={active === i ? "true" : undefined}
              onClick={() => setActive(active === i ? null : i)}
            >
              <span className="pz-n">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="pz-cap">{d.caption}</span>
                <span className="pz-body">{d.body}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Photo({
  crop,
  className,
  alt = "",
  eager = false,
}: {
  crop: Crop;
  className?: string;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <img
        src={crop.src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          objectPosition: crop.pos,
          transformOrigin: crop.pos,
          scale: String(crop.scale),
        }}
      />
    </div>
  );
}

function Reveal({ className, children }: { className?: string; children: ReactNode }) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} data-shown={shown} className={cn("pr-in", className)}>
      {children}
    </div>
  );
}

function Streaks() {
  return (
    <div aria-hidden="true" className="hb-streaks">
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} style={{ ["--i" as string]: i }} />
      ))}
    </div>
  );
}

/**
 * "How the language changed": the eras glide past without stopping, in a
 * loop (see useMarquee). The cards are drawn twice for the loop; the second
 * copy is hidden from screen readers. The arrows still step one card.
 */
const ERAS = HERITAGE.evolution.items;

function Rail() {
  const ref = useRef<HTMLDivElement>(null);
  const { hold } = useMarquee(ref, ERAS.length);

  /** step one card (width plus gap), wrapping around through the copy */
  const go = (dir: number) => {
    const el = ref.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const copy = el?.children[ERAS.length] as HTMLElement | undefined;
    if (!el || !first || !copy) return;
    hold(1800);
    const w = copy.offsetLeft - first.offsetLeft;
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    if (dir < 0 && el.scrollLeft < step) el.scrollLeft += w;
    if (dir > 0 && el.scrollLeft >= w) el.scrollLeft -= w;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <h2 style={W800} className={cn(display, h2Size)}>
          {HERITAGE.evolution.heading}
        </h2>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label="Previous era"
            onClick={() => go(-1)}
            className="sr-round disabled:opacity-35"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next era"
            onClick={() => go(1)}
            className="sr-round disabled:opacity-35"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={ref}
        tabIndex={0}
        role="group"
        aria-label="Design evolution eras"
        className="mt-8 flex gap-4 overflow-x-auto pb-4 [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {[...ERAS, ...ERAS].map((era, i) => {
          const index = i % ERAS.length;
          return (
            <article
              key={`${era.phase}-${i}`}
              aria-hidden={i >= ERAS.length ? true : undefined}
              className="sr-card group w-[260px] shrink-0 md:w-[300px]"
            >
              <div className="relative aspect-[4/5]">
                <Photo
                  crop={EVOLUTION_PHOTOS[index % EVOLUTION_PHOTOS.length]!}
                  className="h-full w-full"
                />
                <div aria-hidden="true" className="sr-card-fade" />
                <Pill className="absolute left-4 top-4">{era.phase}</Pill>
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-4 font-display text-[56px] font-700 leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--lx-soft)/0.5)]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="px-5 pb-5 pt-3 text-[14px] leading-[1.55] text-silver">{era.body}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/** Jump links along the bottom of the hero, to the chapters further down. */
const CHAPTERS = [
  { id: "heritage-origin", label: HERITAGE.origin.heading },
  { id: "heritage-motorsport", label: HERITAGE.motorsport.heading },
  { id: "heritage-timeline", label: HERITAGE.timeline.heading },
  { id: "heritage-signature", label: HERITAGE.signature.heading },
];

function HeritageHero() {
  // the photo and tachymeter drift with the pointer (laptop only, not under reduced motion)
  const stage = useRef<HTMLDivElement>(null);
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
    <section aria-labelledby="heritage-h" className="hh">
      <div className="pr-shell">
        <div ref={stage} className="hb-frame hh-frame">
          <img src={BG} alt="" aria-hidden="true" loading="eager" className="hb-bg hh-bg" />
          <div aria-hidden="true" className="hb-shade" />
          <Streaks />
          <div aria-hidden="true" className="hh-tachy">
            <Tachymeter />
          </div>
          <div className="hh-copy">
            <span aria-hidden="true" className="hb-kicker" />
            <p className="sr-ref mt-5">Heritage</p>
            <h1 id="heritage-h" className="hh-title">
              {HERITAGE.hero.heading}
            </h1>
            <p className="hh-body">{HERITAGE.hero.body}</p>
            <a href="#heritage-origin" className="sr-btn hh-cta">
              Begin the story <ChevronRight size={14} aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Heritage chapters" className="hh-chapters">
            {CHAPTERS.map((c, i) => (
              <a key={c.id} href={`#${c.id}`}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {c.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}

function Page() {
  const stages = HERITAGE.timeline.items;
  return (
    <>
      {/* 01 — Hero: full-screen light-streak photograph and a large tachymeter */}
      <HeritageHero />

      {/* 02 — Origin */}
      <section aria-labelledby="heritage-origin" className="bg-obsidian py-16 lg:py-24">
        <div className="hr-two pr-shell grid grid-cols-12 items-center gap-4 md:gap-10 lg:gap-16">
          <Reveal className="col-span-6">
            <div className="ab-photo !aspect-[4/5] md:!aspect-[5/4]">
              <img
                src={TEMP.landscape1}
                alt="ODA dial in close-up"
                loading="lazy"
                style={{ objectPosition: "45% 40%", transformOrigin: "45% 40%", scale: "1.35" }}
              />
            </div>
          </Reveal>
          <Reveal className="col-span-6">
            <Pill tone="accent">{HERITAGE.origin.marker}</Pill>
            <h2 id="heritage-origin" style={W800} className={cn(display, h2Size, "mt-6")}>
              {HERITAGE.origin.heading}
            </h2>
            <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.7] text-silver">
              {HERITAGE.origin.body}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 03 — Measured at speed: the watch as an instrument */}
      <section aria-labelledby="heritage-motorsport" className="bg-obsidian pb-16 lg:pb-24">
        <div className="pr-shell">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[26px] border border-white/[0.07]">
              <Ambient tint={DEFAULT_TINT} className="-z-10" />
              <Streaks />
              <div className="hr-motor grid grid-cols-12 items-center gap-3 px-4 py-8 md:gap-8 md:px-12 md:py-12 lg:py-16">
                <div className="relative z-10 col-span-5">
                  <span aria-hidden="true" className="hb-kicker" />
                  <h2 id="heritage-motorsport" style={W800} className={cn(display, h2Size, "mt-5")}>
                    {HERITAGE.motorsport.heading}
                  </h2>
                  <p className="mt-6 max-w-[48ch] text-[15px] leading-[1.7] text-platinum/80">
                    {HERITAGE.motorsport.body}
                  </p>
                </div>
                <div className="col-span-7 mx-auto w-full max-w-[520px]">
                  <WatchMotion maskSrc={CUTOUT} tilt={8}>
                    <div className="relative" style={{ aspectRatio: "1293 / 1217" }}>
                      <img
                        src={CUTOUT}
                        alt="ODA Aethereum skeleton chronograph"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)]"
                      />
                    </div>
                  </WatchMotion>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 — The progression */}
      <section
        aria-labelledby="heritage-timeline"
        className="relative overflow-hidden bg-obsidian py-16 lg:py-24"
      >
        <div aria-hidden="true" className="cr-glow" />
        <div className="pr-shell relative">
          <Reveal>
            <h2 id="heritage-timeline" style={W800} className={cn(display, h2Size)}>
              {HERITAGE.timeline.heading}
            </h2>
          </Reveal>
          <ol className="hr-timeline relative mt-12">
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 top-0 w-px bg-gradient-to-b from-[rgb(var(--lx-hot))] via-[rgb(var(--lx))] to-[rgb(var(--lx-cool))] opacity-60"
            />
            {stages.map((node, i) => {
              const right = i % 2 === 1;
              return (
                <li key={node.stage} className="relative grid grid-cols-2 pb-10 last:pb-0 lg:pb-16">
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-0 z-[1] -translate-x-1/2"
                  >
                    <span className="ab-stage-node text-[11px] font-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  {/* text only, set towards the centre line */}
                  <Reveal
                    className={cn(
                      "hr-prog",
                      right ? "col-start-2 pl-8 lg:pl-16" : "col-start-1 pr-8 text-right lg:pr-16",
                    )}
                  >
                    <p className="sr-ref">{node.stage}</p>
                    <h3
                      style={W800}
                      className="mt-2 font-display text-[24px] uppercase leading-[1.02] text-pure-white md:text-[30px]"
                    >
                      {node.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 max-w-[40ch] text-[14.5px] leading-[1.7] text-silver",
                        !right && "ml-auto",
                      )}
                    >
                      {node.body}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 05 — Design evolution */}
      <section aria-label="Design evolution" className="bg-obsidian py-16 lg:py-20">
        <div className="pr-shell">
          <Reveal>
            <Rail />
          </Reveal>
        </div>
      </section>

      {/* 06 — Engineering */}
      <section aria-labelledby="heritage-engineering" className="bg-obsidian py-16 lg:py-24">
        <div className="pr-shell">
          <Reveal>
            <div className="abs-card eng-card">
              <div className="abs-copy">
                <span aria-hidden="true" className="eng-rule" />
                <h2 id="heritage-engineering" className="abs-title">
                  Engineered, not <em>styled</em>
                </h2>
                {/* on phone the text and the three points open from a small button */}
                <PhoneFold title="Read more" className="pf-mini">
                  <p className="eng-body">{HERITAGE.engineering.body}</p>
                  <ul className="eng-rows">
                    {HERITAGE.engineering.stats.map((stat, i) => {
                      const Icon = ENG_ICONS[i] ?? Watch;
                      return (
                        <li key={stat.title} className="eng-row">
                          <span aria-hidden="true" className="eng-icon">
                            <Icon size={20} strokeWidth={1.4} />
                          </span>
                          <span aria-hidden="true" className="eng-n">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>
                            <h3 className="eng-name">{stat.title}</h3>
                            <span className="eng-line">{stat.body}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </PhoneFold>
              </div>
              <div className="abs-photo">
                <span aria-hidden="true" className="abs-arc" />
                <img src={IMG.echelonDusk} alt="Echelon Dusk, its case profile" loading="lazy" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07 — What stays the same: macro crops of the real watch */}
      <section aria-labelledby="heritage-signature" className="bg-obsidian py-16 lg:py-24">
        <div className="pr-shell">
          <Reveal>
            <h2 id="heritage-signature" style={W800} className={cn(display, h2Size)}>
              {HERITAGE.signature.heading}
            </h2>
            <SignaturePuzzle />
            <div className="hr-sig pr-in-stagger mt-10 grid grid-cols-4 gap-2 max-md:!hidden md:gap-4 lg:gap-5">
              {HERITAGE.signature.items.map((d, i) => {
                const m = SIGNATURE_MACROS[i] ?? SIGNATURE_MACROS[0]!;
                return (
                  <article key={d.caption} className="sr-card group">
                    <div className="relative aspect-square bg-[radial-gradient(70%_70%_at_50%_45%,rgb(var(--lx-glow)/0.35),#0b0a10_75%)]">
                      <Photo
                        crop={{ src: CUTOUT, pos: m.pos, scale: m.scale }}
                        alt={`${d.caption} detail`}
                        className="h-full w-full"
                      />
                      <Pill className="absolute left-3 top-3 sm:left-4 sm:top-4">{d.caption}</Pill>
                    </div>
                    <p className="hr-sig-copy px-3.5 pb-4 pt-3 text-silver sm:px-5 sm:pb-5 sm:pt-4">
                      {d.body}
                    </p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 08 — What comes next */}
      <section aria-labelledby="heritage-future" className="bg-obsidian pb-16 lg:pb-24">
        <div className="pr-shell">
          <Reveal>
            <div className="hb-frame flex flex-col items-center justify-center text-center !min-h-[340px]">
              <img src={BG} alt="" aria-hidden="true" loading="lazy" className="hb-bg" />
              <div aria-hidden="true" className="absolute inset-0 -z-[2] bg-[rgba(5,4,9,0.55)]" />
              <h2
                id="heritage-future"
                style={W800}
                className={cn(display, "text-[32px] md:text-[48px]")}
              >
                {HERITAGE.future.heading}
              </h2>
              <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.65] text-platinum/80">
                {HERITAGE.future.body}
              </p>
              <Link to="/collection" className="sr-btn mt-8">
                {HERITAGE.future.button} <ChevronRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
