import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Cog,
  Droplet,
  Gem,
  ShieldCheck,
  Star,
  Watch,
  type LucideIcon,
} from "lucide-react";
import { WireImage } from "@/components/wire";
import { HOME, type IconItem, type IconKey } from "@/content/home";
import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/use-reveal";
import { IMG, HOME_COLLECTION_TILE } from "@/data/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paul Rohanson — Classic Automatic Dress Watches" },
      {
        name: "description",
        content:
          "Paul Rohanson dress watches: Japanese automatic movements, rose gold detailing and full-grain leather straps.",
      },
      { property: "og:title", content: "Paul Rohanson — Classic Automatic Dress Watches" },
      {
        property: "og:description",
        content:
          "Japanese automatic movements, rose gold detailing and full-grain leather. Wear your ambition.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: HOME.hero.slides[0].image },
      { name: "twitter:image", content: HOME.hero.slides[0].image },
    ],
  }),
  component: Index,
});

const ICONS: Record<IconKey, LucideIcon> = {
  cog: Cog,
  gem: Gem,
  watch: Watch,
  droplet: Droplet,
  shield: ShieldCheck,
  star: Star,
};

const SLIDES = HOME.hero.slides;
const HOLD_MS = 5500;
const FADE_MS = 1800;
const COPY_IN_MS = 700;

function Reveal({
  children,
  className,
  stagger,
}: {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} data-shown={shown} className={cn(stagger ? "pr-in-stagger" : "pr-in", className)}>
      {children}
    </div>
  );
}

function Hero() {
  const [imageIndex, setImageIndex] = useState(0);
  const [copyIndex, setCopyIndex] = useState(0);
  const [phase, setPhase] = useState<"still" | "out" | "in">("still");
  const [reduced, setReduced] = useState(false);
  const imageRef = useRef(0);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reducedRef = useRef(false);
  const advanceRef = useRef<(dir: 1 | -1) => void>(() => {});

  const clearTimers = useCallback(() => {
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
  }, []);
  const later = (callback: () => void, delay: number) => {
    timeouts.current.push(setTimeout(callback, delay));
  };
  const advance = (dir: 1 | -1) => {
    clearTimers();
    const next = (imageRef.current + dir + SLIDES.length) % SLIDES.length;
    imageRef.current = next;
    if (reducedRef.current) {
      setImageIndex(next);
      setCopyIndex(next);
      setPhase("still");
      return;
    }
    setPhase("out");
    setImageIndex(next);
    later(() => {
      setCopyIndex(next);
      setPhase("in");
    }, COPY_IN_MS);
    later(() => {
      setPhase("still");
      later(() => advanceRef.current(1), HOLD_MS);
    }, FADE_MS);
  };
  advanceRef.current = advance;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reducedRef.current = media.matches;
      setReduced(media.matches);
      clearTimers();
      if (media.matches) {
        imageRef.current = 0;
        setImageIndex(0);
        setCopyIndex(0);
        setPhase("still");
      } else {
        later(() => advanceRef.current(1), HOLD_MS);
      }
    };
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => {
      clearTimers();
      media.removeEventListener("change", syncMotion);
    };
  }, [clearTimers]);

  const renderCopy = (slide: (typeof SLIDES)[number], inert = false) => (
    <div className="max-w-[480px]" aria-hidden={inert || undefined}>
      <p className="pr-eyebrow pr-hero-copy-item">{slide.eyebrow}</p>
      <h1 className="pr-lux-h mt-5 text-[40px] leading-[1.08] md:text-[40px] lg:text-[68px]">
        {slide.heading.map((line, i) => (
          <span key={i} className={cn("pr-hero-copy-item block whitespace-nowrap", line.length > 20 && "pr-hero-long-line", i === 1 ? "text-gold" : "text-platinum")}>{line}</span>
        ))}
      </h1>
      <p className="pr-lux-body pr-hero-copy-item mt-6">{slide.body}</p>
      {inert || phase === "out" ? (
        <span className="pr-outline pr-hero-copy-item mt-9">{slide.cta}<ArrowRight size={14} className="pr-arrow" aria-hidden /></span>
      ) : (
        <Link to="/collection/$slug" params={{ slug: slide.href.split("/").at(-1) ?? "oda" }} className="pr-outline pr-hero-copy-item mt-9">
          {slide.cta}<ArrowRight size={14} className="pr-arrow" aria-hidden />
        </Link>
      )}
    </div>
  );

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative -mt-[88px] h-[88vh] min-h-[640px] w-full overflow-hidden bg-obsidian md:-mt-[104px]"
    >
      {SLIDES.map((slide, i) => (
        <img
          key={slide.image}
          src={slide.image}
          alt=""
          aria-hidden="true"
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
          data-active={i === imageIndex}
          className="pr-hero-slide absolute inset-0 h-full w-full object-cover object-[center_right]"
        />
      ))}
      <div aria-hidden="true" className="pr-hero-scrim absolute inset-0" />
      <div aria-hidden="true" className="pr-hero-mobile-scrim absolute inset-0 md:hidden" />
      <div className="pr-shell relative flex h-full items-center pt-[88px] md:pt-[104px]">
        <div className="pr-container w-full">
          <div className="pr-hero-copy-grid">
            <div className="pr-hero-sizers" aria-hidden="true">
              {SLIDES.map((slide) => <div key={slide.href} className="pr-hero-sizer">{renderCopy(slide, true)}</div>)}
            </div>
            <div className="pr-hero-current" data-phase={phase} data-reduced={reduced} aria-live="polite" aria-atomic="true" aria-busy={phase === "out"}>
              {renderCopy(SLIDES[copyIndex] ?? SLIDES[0])}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-5 flex flex-col items-end gap-3 md:right-10">
        <p className="text-[13px] tracking-[0.1em] text-silver">
          {String(imageIndex + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
        </p>
        <span aria-hidden className="mr-3 h-10 w-px bg-gold" />
        <div className="flex gap-3 text-silver">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => advance(-1)}
            className="p-1 transition-colors hover:text-platinum"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => advance(1)}
            className="p-1 transition-colors hover:text-platinum"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section aria-label="Product highlights" className="border-y border-hairline bg-rich-black">
      <div className="pr-shell">
        <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:min-h-[88px] lg:grid-cols-4">
          {HOME.trust.map((t, i) => {
            const Icon = ICONS[t.icon];
            return (
              <div
                key={t.title}
                className={cn(
                  "relative flex items-center gap-4 py-5 lg:px-8",
                  i > 0 &&
                    "lg:before:absolute lg:before:bottom-6 lg:before:left-0 lg:before:top-6 lg:before:w-px lg:before:bg-hairline",
                  i === 0 && "lg:pl-0",
                )}
              >
                <Icon size={22} strokeWidth={1.25} className="shrink-0 text-gold" aria-hidden />
                <div>
                  <p className="text-[14px] tracking-[0.1em] text-platinum">{t.title}</p>
                  <p className="mt-0.5 text-[13px] text-silver">{t.body}</p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

function IconCard({ item, centred }: { item: IconItem; centred?: boolean }) {
  const Icon = ICONS[item.icon];
  return (
    <div
      className={cn(
        "pr-card-gold flex h-full flex-col",
        centred ? "items-center px-6 py-8 text-center" : "items-start p-8",
      )}
    >
      <Icon size={24} strokeWidth={1.25} className="text-gold" aria-hidden />
      <h3 className="mt-5 text-[18px] text-platinum">
        {item.title}
      </h3>
      <p className="mt-2 text-[15px] leading-[1.6] text-silver">
        {item.body}
      </p>
    </div>
  );
}

function Why() {
  const w = HOME.why;
  return (
    <section aria-label="Why Paul Rohanson" className="pr-why bg-obsidian">
      <div className="pr-why-container">
        <div className="pr-why-layout">
          <Reveal className="min-w-0">
            <p className="pr-eyebrow">{w.eyebrow}</p>
            <h2 className="pr-lux-h pr-why-heading">
              <span className="block">{w.headingLine1}</span>
              <span className="block">{w.headingLine2}</span>
            </h2>
            <div className="pr-why-rule" aria-hidden="true" />
            <p className="pr-lux-body pr-why-body">{w.body}</p>
            <Link to="/about" className="pr-outline pr-why-cta">
              {w.cta}
              <ArrowRight size={16} className="pr-arrow" aria-hidden />
            </Link>
          </Reveal>
          <Reveal stagger className="pr-why-cards min-w-0">
            {w.cards.map((c) => {
              const Icon = ICONS[c.icon];
              return (
                <div key={c.title} className="pr-card-gold pr-why-card">
                  <Icon size={40} strokeWidth={1.25} className="pr-why-icon shrink-0" aria-hidden />
                  <h3 className="pr-why-card-title text-platinum">{c.title}</h3>
                  <p className="pr-why-card-body text-silver">{c.body}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Featured() {
  const f = HOME.featured;
  return (
    <section aria-label="Featured timepiece" className="border-y border-hairline bg-rich-black">
      <div className="grid grid-cols-1 xl:grid-cols-2">
        <div className="relative aspect-video xl:aspect-auto xl:min-h-[640px]">
          <img
            src={IMG.odaAethereum}
            alt="ODA Aethereum"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <Reveal className="flex flex-col justify-center px-5 py-16 md:px-10 md:py-20 xl:p-20">
          <p className="pr-eyebrow">{f.eyebrow}</p>
          <h2 className="pr-lux-h mt-5 text-[30px] leading-[1.15] lg:text-[46px]">{f.heading}</h2>
          <p className="mt-3 text-[14px] tracking-[0.12em] text-gold">{f.subheading}</p>
          <p className="pr-lux-body mt-6">{f.body}</p>
          <div className="mt-8 grid max-w-[520px] grid-cols-1 gap-6 sm:grid-cols-2">
            {f.specs.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <div key={s.title} className="flex items-start gap-3">
                  <Icon size={20} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="text-[15px] text-platinum">{s.title}</p>
                    <p className="mt-0.5 text-[14px] text-silver">{s.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-10">
            <Link to="/product/$slug" params={{ slug: f.sku }} className="pr-fill pr-metal-fill">
              {f.cta}
              <ArrowRight size={14} className="pr-arrow" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Craftsmanship() {
  const c = HOME.craftsmanship;
  return (
    <section aria-label="Craftsmanship" className="bg-obsidian py-20 lg:py-32">
      <div className="pr-shell">
        <div className="pr-container text-center">
          <Reveal>
            <p className="pr-eyebrow">{c.eyebrow}</p>
            <h2 className="pr-lux-h pr-flank mt-5 text-[26px] leading-[1.2] lg:text-[36px]">
              <span>{c.heading}</span>
            </h2>
            <p className="pr-lux-body mx-auto mt-6 max-w-[62ch]">{c.body}</p>
          </Reveal>
          <Reveal stagger className="mt-14 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.cards.map((card) => (
              <IconCard key={card.title} item={card} centred />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Collection() {
  const c = HOME.collection;
  return (
    <section aria-label="The collection" className="bg-rich-black py-20 lg:py-32">
      <div className="pr-shell">
        <div className="pr-container">
          <div className="mb-10 flex items-baseline justify-between gap-6">
            <h2 className="pr-lux-h text-[26px] lg:text-[36px]">{c.heading}</h2>
            <Link
              to="/collection"
              className="group inline-flex items-center gap-2 text-[13px] tracking-[0.08em] text-gold"
            >
              {c.link}
              <ArrowRight size={14} className="pr-arrow" aria-hidden />
            </Link>
          </div>
          <Reveal stagger className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            {c.tiles.map((t) => (
              <Link
                key={t.slug}
                to="/collection/$slug"
                params={{ slug: t.slug }}
                className="group flex flex-col"
              >
                <div className="pr-tile-box relative aspect-[4/3] overflow-hidden">
                  {HOME_COLLECTION_TILE[t.slug] ? (
                    <img
                      src={HOME_COLLECTION_TILE[t.slug]}
                      alt={`${t.name} collection`}
                      loading="lazy"
                      className="pr-tile-img absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <WireImage ratio="4:3" fill label={t.name} src={undefined} />
                  )}
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[15px] tracking-[0.08em] text-platinum">{t.name}</p>
                    <p className="mt-1 text-[15px] text-silver">{t.description}</p>
                  </div>
                  <ArrowRight size={16} className="pr-arrow mt-0.5 shrink-0 text-gold" aria-hidden />
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  const c = HOME.closing;
  return (
    <section aria-label="Define your legacy" className="relative min-h-[420px] w-full overflow-hidden bg-obsidian">
      <WireImage
        ratio="21:9"
        label={c.imageLabel}
        src={undefined}
        className="absolute inset-0 h-full border-0 [aspect-ratio:auto]"
      />
      <div aria-hidden="true" className="pr-closing-scrim absolute inset-0" />
      <div className="pr-shell relative flex min-h-[420px] items-center py-16">
        <Reveal className="pr-container grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <div>
            <h2 className="pr-lux-h text-[26px] leading-[1.15] lg:text-[36px]">
              <span className="block">{c.headingLine1}</span>
              <span className="block">{c.headingLine2}</span>
            </h2>
            <span aria-hidden className="mt-6 block h-px w-10 bg-gold" />
          </div>
          <div className="max-w-[380px] md:border-l md:border-hairline md:pl-10">
            <p className="pr-lux-body">{c.body}</p>
            <Link to="/shop" className="pr-outline mt-7">
              {c.cta}
              <ArrowRight size={14} className="pr-arrow" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Why />
      <Featured />
      <Craftsmanship />
      <Collection />
      <Closing />
    </>
  );
}
