import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cog,
  Diamond,
  Droplets,
  Gem,
  Moon,
  RotateCw,
  Sparkles,
  Timer,
  type LucideIcon,
} from "lucide-react";
import { HOME } from "@/content/home";
import { IMG } from "@/data/images";
import { useReveal } from "@/hooks/use-reveal";
import { WatchMotion } from "@/components/showroom";
import { cn } from "@/lib/utils";

/**
 * "Precision in every detail" — watch anatomy, as a slider. Each slide is one
 * watch centre stage with numbered hotspots on its actual parts and four
 * matching numbered callouts either side. Hovering or focusing a callout
 * lights its hotspot; otherwise they cycle slowly. Arrows, ticks and swipe
 * change the watch. Callout text only describes what is visible in each photo.
 */

type Feature = {
  title: string;
  body: string;
  icon: LucideIcon;
  /** Hotspot position, % of the image. */
  x: number;
  y: number;
  /** Show the hotspot's label on its left (for spots near the right edge). */
  flip?: boolean;
};

type Slide = {
  slug: string;
  name: string;
  src: string;
  alt: string;
  /** width / height of the image */
  ratio: string;
  /** Transparent cut-out (sheen follows the watch) or a photo on black. */
  cutout: boolean;
  features: Feature[];
};

const AETHEREUM_ICONS: LucideIcon[] = [Sparkles, RotateCw, Diamond, Droplets];
const AETHEREUM_SPOTS = [
  { x: 47, y: 36 }, // rose gold hands / markers
  { x: 40, y: 46 }, // automatic movement wheel
  { x: 35, y: 22 }, // sapphire crystal edge
  { x: 75, y: 55, flip: true }, // screw-down crown / seal
];

const SLIDES: Slide[] = [
  {
    slug: "oda-aethereum",
    name: "ODA Aethereum",
    src: "https://paulrohanson.b-cdn.net/Home/transparentbgviolet.webp",
    alt: "ODA Aethereum — skeleton dial, rose gold hands, screw-down crown",
    ratio: "1293 / 1217",
    cutout: true,
    features: HOME.craftsmanship.features.map((f, i) => ({
      title: f.title,
      body: f.body,
      icon: AETHEREUM_ICONS[i]!,
      ...AETHEREUM_SPOTS[i]!,
    })),
  },
  {
    slug: "echelon-dusk",
    name: "Echelon Dusk",
    src: "/images/detail/echelon-dusk-detail.webp",
    alt: "Echelon Dusk — white dial with moonphase, open heart and small seconds, polished tonneau case",
    ratio: "1293 / 1216",
    cutout: false,
    features: [
      {
        title: "Moonphase",
        body: "A night-blue moon disc set into the upper dial.",
        icon: Moon,
        x: 51,
        y: 25,
      },
      {
        title: "Open heart",
        body: "A window onto the beating balance wheel.",
        icon: Cog,
        x: 38,
        y: 31,
      },
      {
        title: "Small seconds",
        body: "A sub-dial of its own for the running seconds.",
        icon: Timer,
        x: 42,
        y: 45,
      },
      {
        title: "Tonneau case",
        body: "Curved, polished steel that follows the wrist.",
        icon: Gem,
        x: 17,
        y: 50,
      },
    ],
  },
  {
    slug: "cresc-ross",
    name: "Cresc Ross",
    src: "/images/detail/cresc-ross-detail.webp",
    alt: "Cresc Ross — rose gold case, white dial with moonphase, open heart and sub-dial",
    ratio: "1293 / 1216",
    cutout: false,
    features: [
      {
        title: "Rose gold case",
        body: "Brushed and polished surfaces in warm rose gold.",
        icon: Gem,
        x: 23,
        y: 47,
      },
      {
        title: "Open heart",
        body: "The balance wheel in motion, seen through the dial.",
        icon: Cog,
        x: 38,
        y: 34,
      },
      {
        title: "Moonphase",
        body: "Moon and stars on night blue, low on the dial.",
        icon: Moon,
        x: 45,
        y: 45,
      },
      {
        title: "Sub-dial",
        body: "A second register at three o'clock.",
        icon: Timer,
        x: 59,
        y: 37,
        flip: true,
      },
    ],
  },
];

const CYCLE_MS = 3200;
const SWIPE_MIN = 50;

function Callout({
  i,
  feature,
  active,
  onActivate,
  align,
}: {
  i: number;
  feature: Feature;
  active: boolean;
  onActivate: (i: number | null) => void;
  align: "left" | "right";
}) {
  const Icon = feature.icon;
  return (
    <li
      tabIndex={0}
      onMouseEnter={() => onActivate(i)}
      onMouseLeave={() => onActivate(null)}
      onFocus={() => onActivate(i)}
      onBlur={() => onActivate(null)}
      data-active={active ? "true" : undefined}
      aria-describedby={`craft-spot-${i}`}
      className={cn("cr-callout", align === "right" && "text-right")}
    >
      <div className={cn("flex items-center gap-3", align === "right" && "flex-row-reverse")}>
        <span className="cr-num">{String(i + 1).padStart(2, "0")}</span>
        <span aria-hidden="true" className="cr-rule" />
        <Icon aria-hidden="true" size={16} strokeWidth={1.6} className="cr-icon" />
      </div>
      <h3 className="mt-3 text-[15px] font-600 uppercase tracking-[0.08em] text-pure-white">
        {feature.title}
      </h3>
      <p
        className={cn(
          "mt-2 max-w-[30ch] text-[13.5px] leading-[1.55] text-silver",
          align === "right" && "ml-auto",
        )}
      >
        {feature.body}
      </p>
    </li>
  );
}

export function Craftsmanship() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const [slideIndex, setSlideIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useRef(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [cutoutFailed, setCutoutFailed] = useState(false);
  const slideImg = useRef<HTMLImageElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  /** after a swipe on the phone row, the auto-advance waits until this time */
  const holdUntil = useRef(0);
  const slide = SLIDES[slideIndex]!;
  const active = hovered ?? cycle;
  const total = slide.features.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = sectionRef.current;
    const obs = new IntersectionObserver(([e]) => (visible.current = Boolean(e?.isIntersecting)), {
      threshold: 0.2,
    });
    if (node) obs.observe(node);
    const id = window.setInterval(() => {
      if (visible.current && Date.now() >= holdUntil.current) setCycle((c) => (c + 1) % total);
    }, CYCLE_MS);
    return () => {
      window.clearInterval(id);
      obs.disconnect();
    };
  }, [total]);

  useEffect(() => {
    const el = slideImg.current;
    if (SLIDES[slideIndex]?.cutout && el && el.complete && el.naturalWidth === 0)
      setCutoutFailed(true);
  }, [slideIndex]);

  // phone: the row of notes slides to the note that is lit (1 → 2 → 3 → 4)
  const railSilent = useRef(false);
  useEffect(() => {
    const rail = railRef.current;
    const card = rail?.children[active] as HTMLElement | undefined;
    if (!rail || !card || getComputedStyle(rail).display === "none") return;
    const max = rail.scrollWidth - rail.clientWidth;
    const left = Math.min(
      max,
      card.offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft),
    );
    if (Math.abs(rail.scrollLeft - left) < 4) return;
    railSilent.current = true;
    rail.scrollTo({ left, behavior: "smooth" });
    const t = window.setTimeout(() => (railSilent.current = false), 700);
    return () => window.clearTimeout(t);
  }, [active, slideIndex]);

  /** a swipe on the row: light the note it settles on and pause the cycle */
  const settle = useRef(0);
  const onRailScroll = () => {
    if (railSilent.current) return;
    holdUntil.current = Date.now() + 6000;
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      const rail = railRef.current;
      if (!rail) return;
      const cards = Array.from(rail.children) as HTMLElement[];
      let best = 0;
      let dist = Infinity;
      cards.forEach((c, i) => {
        const d = Math.abs(c.offsetLeft - rail.offsetLeft - rail.scrollLeft - 20);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      // the last note cannot reach the left edge: at the end of the row it is the one in view
      if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) best = cards.length - 1;
      setCycle(best);
    }, 140);
  };

  const onActivate = (i: number | null) => {
    setHovered(i);
    if (i !== null) setCycle(i);
  };

  const go = (i: number) => {
    setSlideIndex(((i % SLIDES.length) + SLIDES.length) % SLIDES.length);
    setCycle(0);
    setHovered(null);
  };

  const onPointerDown = (e: PointerEvent) => {
    swipeStart.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: PointerEvent) => {
    const s = swipeStart.current;
    swipeStart.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.2) {
      go(slideIndex + (dx < 0 ? 1 : -1));
    }
  };

  // the cut-out lives on the external image server: if it cannot load, show the
  // local studio photo and hide the hotspots (they are placed for the cut-out)
  const fallback = slide.cutout && cutoutFailed;
  const image = (
    <div className="relative" style={{ aspectRatio: fallback ? "1 / 1" : slide.ratio }}>
      <img
        ref={slideImg}
        onError={() => slide.cutout && setCutoutFailed(true)}
        src={fallback ? IMG.odaAethereum : slide.src}
        alt={slide.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={cn(
          "absolute inset-0 h-full w-full object-contain",
          slide.cutout && !fallback ? "drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)]" : "cr-photo",
        )}
      />
      {!fallback &&
        slide.features.map((f, i) => (
          <button
            key={f.title}
            id={`craft-spot-${i}`}
            type="button"
            onMouseEnter={() => onActivate(i)}
            onMouseLeave={() => onActivate(null)}
            onFocus={() => onActivate(i)}
            onBlur={() => onActivate(null)}
            aria-label={`${String(i + 1).padStart(2, "0")} — ${f.title}`}
            data-active={active === i ? "true" : undefined}
            data-flip={f.flip ? "true" : undefined}
            className="cr-spot"
            style={{ left: `${f.x}%`, top: `${f.y}%` }}
          >
            <span aria-hidden="true" className="cr-spot-ring" />
            <span aria-hidden="true" className="cr-spot-dot">
              {i + 1}
            </span>
            <span aria-hidden="true" className="cr-spot-label">
              {f.title}
            </span>
          </button>
        ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="craftsmanship"
      aria-labelledby="craft-h"
      aria-roledescription="carousel"
      className="relative overflow-hidden bg-obsidian py-16 lg:py-24"
    >
      <div aria-hidden="true" className="cr-glow" />
      <div className="pr-shell relative">
        <div ref={ref} data-shown={shown} className="pr-in">
          {/* header: heading first, intro centred beneath it */}
          <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
            <h2
              id="craft-h"
              style={{ fontWeight: 800 }}
              className="font-display text-[30px] uppercase leading-[0.98] text-pure-white md:text-[40px] lg:text-[48px]"
            >
              {HOME.craftsmanship.heading}
            </h2>
            <span aria-hidden="true" className="cr-head-rule" />
            <p className="max-w-[60ch] text-[14.5px] leading-[1.7] text-silver">
              {HOME.craftsmanship.body}
            </p>
          </div>

          {/* slide: callouts either side of the watch */}
          <div
            key={slide.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${slideIndex + 1} of ${SLIDES.length}: ${slide.name}`}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
            className="cr-slide mt-10 grid lg:!mt-12 touch-pan-y grid-cols-12 items-center gap-2 sm:gap-4 lg:mt-6 lg:gap-6"
          >
            <ol className="col-span-3 grid grid-cols-1 gap-2 max-md:hidden lg:gap-5">
              {[0, 1].map((i) => (
                <Callout
                  key={i}
                  i={i}
                  feature={slide.features[i]!}
                  active={active === i}
                  onActivate={onActivate}
                  align="right"
                />
              ))}
            </ol>

            <div className="col-span-6 mx-auto w-full max-w-[560px] max-md:col-span-12 max-md:max-w-[340px]">
              {slide.cutout && !fallback ? (
                <WatchMotion tilt={6} maskSrc={slide.src}>
                  {image}
                </WatchMotion>
              ) : (
                <WatchMotion tilt={6}>{image}</WatchMotion>
              )}
            </div>

            <ol start={3} className="col-span-3 grid grid-cols-1 gap-2 max-md:hidden lg:gap-5">
              {[2, 3].map((i) => (
                <Callout
                  key={i}
                  i={i}
                  feature={slide.features[i]!}
                  active={active === i}
                  onActivate={onActivate}
                  align="left"
                />
              ))}
            </ol>
          </div>

          {/* phone: the four notes as a swipe row under the watch, readable size */}
          <ol
            ref={railRef}
            onScroll={onRailScroll}
            onTouchStart={() => {
              // a finger on the row: the visitor is in charge for a moment
              railSilent.current = false;
              holdUntil.current = Date.now() + 6000;
            }}
            className="cr-rail ph-rail md:hidden"
          >
            {[0, 1, 2, 3].map((i) => (
              <Callout
                key={i}
                i={i}
                feature={slide.features[i]!}
                active={active === i}
                onActivate={onActivate}
                align="left"
              />
            ))}
          </ol>

          {/* controls: previous · watch name and ticks · next */}
          <div className="cr-nav">
            <button
              type="button"
              onClick={() => go(slideIndex - 1)}
              className="sr-round h-10 w-10"
              aria-label={`Previous: ${SLIDES[(slideIndex - 1 + SLIDES.length) % SLIDES.length]!.name}`}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <div className="cr-nav-mid">
              <Link to="/product/$slug" params={{ slug: slide.slug }} className="cr-nav-name">
                {slide.name}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
              <div className="cr-nav-ticks" role="group" aria-label="Choose a watch">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={s.name}
                    aria-current={i === slideIndex ? "true" : undefined}
                    data-active={i === slideIndex ? "true" : undefined}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => go(slideIndex + 1)}
              className="sr-round h-10 w-10"
              aria-label={`Next: ${SLIDES[(slideIndex + 1) % SLIDES.length]!.name}`}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
