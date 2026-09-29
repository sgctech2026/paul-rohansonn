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

const SLIDES = [IMG.odaHero, IMG.crescHero, IMG.echelonHero];
const SLIDE_MS = 6000;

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
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), SLIDE_MS);
  }, []);

  useEffect(() => {
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [start]);

  const go = (dir: 1 | -1) => {
    setActive((a) => (a + dir + SLIDES.length) % SLIDES.length);
    start();
  };

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative -mt-[88px] h-[88vh] min-h-[640px] w-full overflow-hidden bg-obsidian md:-mt-[104px]"
    >
      {SLIDES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={HOME.hero.slideLabels[i]}
          aria-hidden={i !== active}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
          data-active={i === active}
          className="pr-hero-slide absolute inset-0 h-full w-full object-cover object-[center_right]"
        />
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(10,8,6,0.92) 0%, rgba(10,8,6,0.55) 40%, rgba(10,8,6,0) 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 md:hidden"
        style={{ background: "linear-gradient(to top, rgba(10,8,6,0.85) 0%, rgba(10,8,6,0) 60%)" }}
      />
      <div className="pr-shell relative flex h-full items-center pt-[88px] md:pt-[104px]">
        <div className="pr-container w-full">
          <div className="max-w-[480px]">
            <p className="pr-eyebrow">{HOME.hero.eyebrow}</p>
            <h1 className="pr-lux-h mt-5 text-[40px] leading-[1.08] md:text-[52px] md:whitespace-nowrap lg:text-[64px]">
              <span className="block text-platinum">{HOME.hero.line1}</span>
              <span className="block text-gold">{HOME.hero.line2}</span>
              <span className="block text-platinum">{HOME.hero.line3}</span>
            </h1>
            <p className="pr-lux-body mt-6">{HOME.hero.body}</p>
            <Link to="/shop" className="pr-outline mt-9">
              {HOME.hero.cta}
              <ArrowRight size={14} className="pr-arrow" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-5 flex flex-col items-end gap-3 md:right-10">
        <p className="text-[13px] tracking-[0.1em] text-silver" aria-live="polite">
          {String(active + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
        </p>
        <span aria-hidden className="mr-3 h-10 w-px bg-gold" />
        <div className="flex gap-3 text-silver">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(-1)}
            className="p-1 transition-colors hover:text-platinum"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(1)}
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
                  <p className="text-[12px] tracking-[0.1em] text-platinum">{t.title}</p>
                  <p className="mt-0.5 text-[11px] text-silver">{t.body}</p>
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
      <h3 className={cn("mt-5 text-platinum", centred ? "text-[13px]" : "text-[15px]")}>
        {item.title}
      </h3>
      <p className={cn("mt-2 leading-[1.6] text-silver", centred ? "text-[12px]" : "text-[13px]")}>
        {item.body}
      </p>
    </div>
  );
}

function Why() {
  const w = HOME.why;
  return (
    <section aria-label="Why Paul Rohanson" className="bg-obsidian py-20 lg:py-32">
      <div className="pr-shell">
        <div className="pr-container grid grid-cols-1 gap-12 xl:grid-cols-12 xl:gap-10">
          <Reveal className="xl:col-span-5">
            <p className="pr-eyebrow">{w.eyebrow}</p>
            <h2 className="pr-lux-h mt-5 text-[34px] leading-[1.15] lg:text-[44px]">
              <span className="block">{w.headingLine1}</span>
              <span className="block">{w.headingLine2}</span>
            </h2>
            <p className="pr-lux-body mt-6">{w.body}</p>
            <Link to="/about" className="pr-outline mt-9">
              {w.cta}
              <ArrowRight size={14} className="pr-arrow" aria-hidden />
            </Link>
          </Reveal>
          <Reveal stagger className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 xl:col-span-7">
            {w.cards.map((c) => (
              <IconCard key={c.title} item={c} />
            ))}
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
          <h2 className="pr-lux-h mt-5 text-[32px] leading-[1.15] lg:text-[40px]">{f.heading}</h2>
          <p className="mt-3 text-[14px] tracking-[0.12em] text-gold">{f.subheading}</p>
          <p className="pr-lux-body mt-6">{f.body}</p>
          <div className="mt-8 grid max-w-[520px] grid-cols-1 gap-6 sm:grid-cols-2">
            {f.specs.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <div key={s.title} className="flex items-start gap-3">
                  <Icon size={20} strokeWidth={1.25} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="text-[13px] text-platinum">{s.title}</p>
                    <p className="mt-0.5 text-[12px] text-silver">{s.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-10">
            <Link to="/product/$slug" params={{ slug: f.sku }} className="pr-fill">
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
            <h2 className="pr-lux-h pr-flank mt-5 text-[30px] leading-[1.2] lg:text-[40px]">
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
            <h2 className="pr-lux-h text-[26px] lg:text-[32px]">{c.heading}</h2>
            <Link
              to="/collection"
              className="group inline-flex items-center gap-2 text-[12px] tracking-[0.16em] text-gold"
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
                    <p className="text-[14px] tracking-[0.1em] text-platinum">{t.name}</p>
                    <p className="mt-1 text-[12px] text-silver">{t.description}</p>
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
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,8,6,0.88) 0%, rgba(10,8,6,0) 65%)" }}
      />
      <div className="pr-shell relative flex min-h-[420px] items-center py-16">
        <Reveal className="pr-container grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <div>
            <h2 className="pr-lux-h text-[34px] leading-[1.15] lg:text-[44px]">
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
