import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HOME } from "@/content/home";
import { COLLECTIONS, PRODUCTS, type Product } from "@/data/products";
import { Craftsmanship } from "@/components/Craftsmanship";
import { HeritageBand } from "@/components/HeritageBand";
import { WarrantySection } from "@/components/WarrantySection";
import { HomeFaq } from "@/components/HomeFaq";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { Materials, OnTheWrist } from "@/components/HomeSections";
import { Ambient, Pill, TickPager, WatchMotion } from "@/components/showroom";
import { Bezel } from "@/components/luxe";
import { tintFor, tintVars } from "@/data/tints";
import { cn } from "@/lib/utils";
import { useMarquee } from "@/hooks/use-marquee";
import { COLLECTION_TILE, PRODUCT_PHOTO } from "@/data/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paul Rohanson — Luxury Timepieces" },
      {
        name: "description",
        content: "Paul Rohanson luxury watches: collections, heritage and made-to-last timepieces.",
      },
      { property: "og:title", content: "Paul Rohanson — Luxury Timepieces" },
      {
        property: "og:description",
        content: "Paul Rohanson luxury watches: collections, heritage and made-to-last timepieces.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const HERO_CUTOUT = "https://paulrohanson.b-cdn.net/Home/transparentbgviolet.webp";

/**
 * Hero slides. Currently a single watch, ODA Aethereum (owner's choice).
 * Add entries to bring the carousel back: arrows, ticks, swipe and the
 * auto-advance all switch on by themselves once there is more than one.
 * `cutout` is a transparent-background image; `zoom` compensates for
 * cut-outs that have a lot of empty margin around the watch.
 * (A Cresc Liszt cut-out is still at /images/cresc-liszt-cutout.png.)
 */
const HERO_SLIDE_CONFIG: { slug: string; cutout?: string; zoom?: number }[] = [
  { slug: "oda-aethereum", cutout: HERO_CUTOUT },
];

const HERO_SLIDES = HERO_SLIDE_CONFIG.map((s) => ({
  ...s,
  product: PRODUCTS.find((p) => p.slug === s.slug),
})).filter((s): s is typeof s & { product: Product } => Boolean(s.product));

const HERO_INTERVAL = 8000;
/** Horizontal distance (px) a swipe or drag must travel to change slide. */
const SWIPE_MIN = 50;

/**
 * Swipe (touch) and drag (mouse) to change slide. `touch-action: pan-y` on the
 * element keeps vertical page scrolling native; a gesture that moved enough to
 * count as a swipe swallows the click that follows, so links don't fire.
 */
function useSwipe(onSwipe: (dir: 1 | -1) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  return {
    onPointerDown: (e: PointerEvent) => {
      if (e.button !== 0) return;
      start.current = { x: e.clientX, y: e.clientY };
      swiped.current = false;
    },
    onPointerUp: (e: PointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.2) {
        swiped.current = true;
        onSwipe(dx < 0 ? 1 : -1);
      }
    },
    onPointerCancel: () => {
      start.current = null;
    },
    onClickCapture: (e: MouseEvent) => {
      if (swiped.current) {
        e.preventDefault();
        e.stopPropagation();
        swiped.current = false;
      }
    },
    onDragStart: (e: DragEvent) => e.preventDefault(),
  };
}

function HeroVisual({ product, cutout }: { product: Product; cutout?: string | undefined }) {
  // The cut-out lives on the external image server; if it cannot load, show the
  // local photo instead. It may fail before the page finishes loading (no
  // onError then), so the image is also checked once mounted.
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (cutout && !failed) {
    return (
      <WatchMotion maskSrc={cutout} className="h-full w-full">
        <img
          ref={ref}
          onError={() => setFailed(true)}
          src={cutout}
          alt={product.name}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]"
        />
      </WatchMotion>
    );
  }
  return (
    <WatchMotion className="mx-auto aspect-square h-full max-w-full">
      <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_120px_-30px_var(--sr-glow)]">
        <img
          src={product.photo}
          alt={product.name}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    </WatchMotion>
  );
}

function Hero() {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);
  const total = HERO_SLIDES.length;
  const slide = HERO_SLIDES[index]!;
  const { product } = slide;
  const tint = tintFor(product.collectionSlug);
  const prev = HERO_SLIDES[(index - 1 + total) % total]!.product;
  const next = HERO_SLIDES[(index + 1) % total]!.product;
  const collection = COLLECTIONS.find((c) => c.slug === product.collectionSlug);
  const go = (i: number) => setIndex(((i % total) + total) % total);
  const swipe = useSwipe((dir) => setIndex((i) => (((i + dir) % total) + total) % total));

  const isCarousel = total > 1;

  useEffect(() => {
    if (total < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current && document.visibilityState === "visible") {
        setIndex((i) => (i + 1) % total);
      }
    }, HERO_INTERVAL);
    return () => window.clearInterval(id);
  }, [total]);

  return (
    <section
      id="hero"
      aria-roledescription={isCarousel ? "carousel" : undefined}
      aria-label={isCarousel ? "Featured timepieces" : product.name}
      className="relative w-full overflow-hidden"
      style={tintVars(tint)}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <Ambient tint={tint} />
      <h1 className="sr-only">
        Paul Rohanson — {HOME.hero.headingLine1} {HOME.hero.headingLine2}
      </h1>

      <div className="pr-shell relative flex min-h-[calc(100svh-80px)] flex-col justify-center py-8 lg:max-h-[900px] lg:min-h-[640px] lg:py-10">
        {/* Stage: text and watch as one centred, balanced block */}
        <div
          key={product.slug}
          aria-live={isCarousel ? "polite" : undefined}
          {...(isCarousel ? swipe : {})}
          className="hm-hero-stage touch-pan-y select-none"
        >
          {/* left: minimal — collection, name, one line, one action */}
          <div className="hm-hero-copy sr-rise">
            <p className="hm-hero-eyebrow">
              <span aria-hidden="true" className="hm-hero-eyebrow-rule" />
              {collection?.fullName ?? product.collection}
            </p>
            {/* serif name: collection upright, model in italics */}
            <h2 className="hm-hero-title">
              <span className="block">{product.name.split(" ")[0]}</span>
              <em className="block">{product.name.split(" ").slice(1).join(" ")}</em>
            </h2>
            <p className="hm-hero-desc">{product.description}</p>
            <div className="hm-hero-actions">
              <Link to="/product/$slug" params={{ slug: product.slug }} className="hm-hero-pill">
                Discover
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/shop" className="hm-hero-link">
                Explore collection
              </Link>
            </div>
          </div>

          <div className="hm-hero-visual sr-float-in">
            <span aria-hidden="true" className="hm-hero-halo" />
            {/* a slowly turning minute track behind the watch, and its floor shadow */}
            <div aria-hidden="true" className="hm-hero-bezel">
              <Bezel label={`Paul Rohanson · ${product.name} · ${product.ref}`} />
            </div>
            <span aria-hidden="true" className="hm-hero-floor" />
            <div className="h-full w-full" style={{ transform: `scale(${slide.zoom ?? 1})` }}>
              <HeroVisual product={product} cutout={slide.cutout} />
            </div>
          </div>
        </div>

        {/* hairline strip: three quiet facts and a scroll cue */}
        <div className="hm-hero-strip">
          <ul>
            <li>{product.movement}</li>
            <li>{product.crystal} crystal</li>
            <li>Water resistant {product.waterResistance}</li>
          </ul>
          <a href="#hero-next" className="hm-hero-scroll">
            Scroll
            <span aria-hidden="true" className="hm-hero-scroll-line" />
          </a>
        </div>

        {/* Bottom bar: prev · ticks · next (only when there is more than one slide) */}
        {isCarousel && (
          <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-5">
            <button
              type="button"
              onClick={() => go(index - 1)}
              className="group flex items-center gap-3 text-left"
              aria-label={`Previous: ${prev.name}`}
            >
              <span className="sr-round h-8 w-8">
                <ChevronLeft size={14} aria-hidden="true" />
              </span>
            </button>
            <TickPager count={total} index={index} onSelect={go} label="Timepiece" />
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="group flex items-center gap-3 text-right"
              aria-label={`Next: ${next.name}`}
            >
              <span className="sr-round h-8 w-8">
                <ChevronRight size={14} aria-hidden="true" />
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/** One watch per collection, from photos kept in the project (the CDN tiles are down). */
const TILE_PHOTO: Record<string, string | undefined> = {
  oda: PRODUCT_PHOTO["oda-aethereum"],
  cresc: PRODUCT_PHOTO["cresc-liszt"],
  echelon: PRODUCT_PHOTO["echelon-dusk"],
};

/** Row of three rounded collection cards directly under the hero. */
function HeroCollections() {
  // on phone the tiles glide past in a loop (drawn twice; the copy is phone-only)
  const tilesRef = useRef<HTMLDivElement>(null);
  const tiles = HOME.collection.tiles;
  useMarquee(tilesRef, tiles.length);
  return (
    <section
      id="hero-next"
      aria-label={HOME.collection.heading}
      className="relative bg-obsidian pb-6 pt-10"
    >
      <div className="pr-shell">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="sr-display text-[28px] md:text-[36px]">{HOME.collection.heading}</h2>
          <Link
            to="/collection"
            className="sr-ref border-b border-[var(--sr-accent)] pb-1 text-platinum"
          >
            {HOME.collection.link}
          </Link>
        </div>
        <div ref={tilesRef} className="hm-tiles grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
          {[...tiles, ...tiles].map((c, i) => (
            <Link
              key={`${c.slug}-${i}`}
              to="/collection/$slug"
              params={{ slug: c.slug }}
              aria-hidden={i >= tiles.length ? true : undefined}
              tabIndex={i >= tiles.length ? -1 : undefined}
              className={cn("sr-card group block", i >= tiles.length && "hm-tile-copy")}
              style={tintVars(tintFor(c.slug))}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={TILE_PHOTO[c.slug] ?? COLLECTION_TILE[c.slug]}
                  alt={c.name}
                  loading="lazy"
                  className="sr-card-img h-full w-full object-cover"
                />
                <div aria-hidden="true" className="sr-card-fade" />
                <Pill className="absolute left-4 top-4">{HOME.collection.exploreLabel}</Pill>
              </div>
              <div className="hm-tile-body px-5 pb-5 pt-2">
                <p className="sr-name">{c.name}</p>
                <p className="mt-2 text-[13px] leading-5 text-silver">{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    // .pg-rhythm: one content width, one section rhythm and a divider between sections
    <div className="pg-rhythm">
      {/* The watches */}
      <Hero />
      <HeroCollections />

      {/* How they are made: the details, then the materials */}
      <Craftsmanship />
      <Materials />

      {/* How they wear */}
      <OnTheWrist />

      {/* Where the design comes from */}
      <HeritageBand />

      {/* Proof, then reassurance: reviews, warranty, common questions */}
      <ReviewCarousel />
      <WarrantySection />
      <HomeFaq />

      {/* the closing "Your time starts here" now sits in the About hero */}
    </div>
  );
}
