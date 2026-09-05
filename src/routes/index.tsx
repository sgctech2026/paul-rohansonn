import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Cog,
  Crosshair,
  Diamond,
  Droplet,
  Gem,
  Headset,
  RotateCw,
  ShieldCheck,
  Truck,
  Watch,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { WireImage, WireLabel, WireSection } from "@/components/wire";
import { FaqAccordionItem } from "@/components/FaqAccordion";
import { HOME } from "@/content/home";
import { PRODUCTS } from "@/data/products";
import { formatPHP } from "@/context/cart";
import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/use-reveal";

const CRAFT_ICONS = { cog: Cog, rotate: RotateCw, diamond: Diamond, droplet: Droplet } as const;
import { TEMP, portraitAt } from "@/data/temp-images";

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

function FullBleedSection({
  id,
  label,
  children,
  className,
}: {
  id: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section id={id} aria-label={label} className={cn("pr-section", className)}>
      <div ref={ref} data-shown={shown} className="pr-in">
        <div className="pr-shell">
          <WireLabel className="mb-6">{label}</WireLabel>
        </div>
        {children}
      </div>
    </section>
  );
}

const WARRANTY_ICONS: LucideIcon[] = [ShieldCheck, Truck, Headset, Wrench];

const HERO_FEATURE_ICONS: LucideIcon[] = [Crosshair, Gem, BadgeCheck, ShieldCheck];

function FeatureIcon({ Icon }: { Icon: LucideIcon }) {
  return (
    <span aria-hidden="true" className="pr-feat-icon flex h-9 w-9 shrink-0 items-center justify-center text-silver">
      <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
    </span>
  );
}

function HeroFeatureStrip() {
  return (
    <div className="pr-hero-strip relative border-t border-hairline bg-obsidian/88 py-4 backdrop-blur lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[88px] lg:py-0">
      <div className="pr-shell h-full">
        <ul className="grid h-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {HOME.hero.features.map((f, i) => (
            <li
              key={f.title}
              className={cn(
                "pr-feat relative flex items-center gap-3",
                i > 0 &&
                  "lg:before:absolute lg:before:bottom-6 lg:before:left-0 lg:before:top-6 lg:before:w-px lg:before:bg-hairline",
                i > 0 && "lg:pl-6",
                i < 3 && "lg:pr-6",
              )}
            >
              <FeatureIcon Icon={HERO_FEATURE_ICONS[i] ?? Crosshair} />
              <div>
                <p className="pr-feat-title text-caption text-platinum" style={{ letterSpacing: "0.08em" }}>
                  {f.title}
                </p>
                <p className="text-[12px] leading-4 text-silver">{f.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const HERO_IMAGE =
  "https://paulrohanson.b-cdn.net/Home/ChatGPT%20Image%20Sep%205%2C%202026%2C%2009_23_04%20AM.webp";

const HERO_HOLD = 5000;
const HERO_FADE = 1600;
const HERO_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

function HeroProductLoop({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(0);
  const [entered, setEntered] = useState(false);
  const [loop, setLoop] = useState(false);
  const paused = useRef({ hidden: false, offscreen: false, hover: false });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 389px)").matches;
    const enter = window.setTimeout(() => setEntered(true), 200);
    if (reduced || narrow) return () => window.clearTimeout(enter);

    const start = window.setTimeout(() => setLoop(true), 1000);
    return () => {
      window.clearTimeout(enter);
      window.clearTimeout(start);
    };
  }, []);

  useEffect(() => {
    if (!loop) return;
    const node = ref.current;
    let timer = 0;

    const onVisibility = () => {
      paused.current.hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    let obs: IntersectionObserver | undefined;
    if (node) {
      obs = new IntersectionObserver(
        ([e]) => {
          paused.current.offscreen = !e!.isIntersecting;
        },
        { threshold: 0 },
      );
      obs.observe(node);
    }

    const tick = () => {
      const p = paused.current;
      if (p.hidden || p.offscreen || p.hover) {
        timer = window.setTimeout(tick, 400);
        return;
      }
      setFrame((f) => (f === 0 ? 1 : 0));
      timer = window.setTimeout(tick, HERO_HOLD + HERO_FADE);
    };
    timer = window.setTimeout(tick, HERO_HOLD);

    return () => {
      window.clearTimeout(timer);
      obs?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [loop]);

  const layer = (src: string, index: number, eager: boolean) => {
    const active = frame === index;
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        decoding="async"
        {...(eager
          ? { loading: "eager" as const, fetchPriority: "high" as const }
          : { loading: "eager" as const })}
        className="absolute inset-0 h-full w-full object-contain will-change-[opacity,transform]"
        style={{
          objectPosition: "center",
          opacity: eager ? (entered && active ? 1 : 0) : active ? 1 : 0,
          transform: active ? "scale(1)" : "scale(1.015)",
          transition: `opacity ${eager && !loop ? 800 : HERO_FADE}ms ${HERO_EASE}, transform ${HERO_FADE}ms ${HERO_EASE}`,
        }}
      />
    );
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      onMouseEnter={() => {
        paused.current.hover = true;
      }}
      onMouseLeave={() => {
        paused.current.hover = false;
      }}
      className={className}
    >
      {layer(TEMP.watchMain, 0, true)}
      {layer(TEMP.watchParts, 1, false)}
    </div>
  );
}


function Hero() {
  const content = (
    <div className="pr-hero-content max-w-[400px] xl:max-w-[460px]">
      <p
        className="text-caption font-500 text-electric-purple"
        style={{ letterSpacing: "0.14em" }}
      >
        {HOME.hero.eyebrow}
      </p>
      <h1
        className="text-display-l lg:text-display-xl mt-4 font-600"
        style={{ letterSpacing: "-0.02em" }}
      >
        <span className="block text-white">{HOME.hero.headingLine1}</span>
        <span className="block text-electric-purple">{HOME.hero.headingLine2}</span>
      </h1>
      <p className="text-body mt-6 max-w-[46ch] text-silver">{HOME.hero.body}</p>
      <Link
        to="/shop"
        className="pr-btn pr-btn-secondary mt-8 inline-flex h-12 w-full items-center justify-center gap-2 md:w-auto"
      >
        {HOME.hero.primaryCta}
        <ChevronRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );

  return (
    <section id="hero" aria-label="Hero" className="relative w-full overflow-x-clip bg-obsidian">
      {/* Mobile / small tablet: stacked */}
      <div className="relative min-h-[70vh] w-full bg-obsidian lg:hidden">
        <img
          src={HERO_IMAGE}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_top] md:object-[center_right]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.92) 42%, rgba(8,8,8,0) 100%)",
          }}
        />
        <div className="pr-shell relative flex flex-col justify-center gap-8 py-14">
          <HeroProductLoop className="relative mx-auto aspect-square w-[78vw]" />
          {content}
        </div>
      </div>

      {/* Desktop / tablet: layered */}
      <div className="relative hidden h-[78vh] max-h-[860px] min-h-[640px] w-full bg-obsidian lg:block">
        <img
          src={HERO_IMAGE}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_right]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0) 58%)",
          }}
        />
        <HeroProductLoop className="absolute bottom-[calc(88px+2%)] left-[52%] top-[8%] w-[46%]" />
        <div className="pr-shell absolute inset-x-0 bottom-[88px] top-0 flex items-center">
          <div className="pr-container">{content}</div>
        </div>
        <HeroFeatureStrip />
      </div>


      <div className="lg:hidden">
        <HeroFeatureStrip />
      </div>
    </section>
  );
}

const SPEC_ICONS: LucideIcon[] = [RotateCw, Droplet, Diamond, Watch];

function SpecChip({ label, Icon }: { label: string; Icon: LucideIcon }) {
  return (
    <div className="pr-spec flex items-center gap-3">
      <span
        aria-hidden="true"
        className="pr-spec-icon flex h-8 w-8 shrink-0 items-center justify-center text-silver"
      >
        <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="text-caption text-platinum">{label}</span>
    </div>
  );
}

function FeaturedWatch() {
  const [ctaActive, setCtaActive] = useState(false);
  const product = (PRODUCTS.find((p) => p.slug === HOME.featured.sku) ?? PRODUCTS[0])!;
  const specs = [
    `${product.movement} movement`,
    `Water resistant ${product.waterResistance}`,
    HOME.featured.crystal,
    product.strap,
  ];

  return (
    <section
      id="featured-watch"
      aria-label="Featured watch"
      className="pr-surface-wash relative w-full overflow-x-clip py-20 lg:py-32"
    >
      <WireImage
        ratio="21:9"
        label={HOME.featured.backdropLabel}
        src={TEMP.heroBg}
        decorative
        className="absolute inset-0 h-full border-0 opacity-40 [aspect-ratio:auto]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to right, rgba(8,8,8,1) 0%, rgba(8,8,8,0) 55%)",
        }}
      />
      <div className="pr-shell relative">
        <div className="pr-container">
          <WireLabel className="mb-6">Featured watch</WireLabel>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div
              data-lift={ctaActive ? "true" : "false"}
              className="pr-lift order-1 lg:order-2 lg:col-span-7 lg:mr-[-24px] lg:w-[calc(100%+24px)]"
            >
              <WireImage
                ratio="4:3"
                label={HOME.featured.productLabel}
                src={TEMP.watchMain}
                className="border-0 bg-transparent"
              />
            </div>
            <div className="order-2 max-w-[480px] lg:order-1 lg:col-span-5">
              <p className="text-caption text-electric-purple" style={{ letterSpacing: "0.12em" }}>
                {HOME.featured.eyebrow}
              </p>
              <h2 className="text-h1 lg:text-display-l mt-4 text-white">{product.name}</h2>
              <p className="text-body-l mt-6 max-w-[52ch] text-silver">{product.description}</p>
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                {specs.map((spec, i) => (
                  <SpecChip key={spec} label={spec} Icon={SPEC_ICONS[i] ?? RotateCw} />
                ))}
              </div>
              <p className="text-h3 mt-6 text-platinum">{formatPHP(product.price)}</p>
              <Link
                to="/product/$slug"
                params={{ slug: product.slug }}
                onMouseEnter={() => setCtaActive(true)}
                onMouseLeave={() => setCtaActive(false)}
                onFocus={() => setCtaActive(true)}
                onBlur={() => setCtaActive(false)}
                className="pr-btn pr-btn-secondary mt-6 w-full lg:w-auto"
              >
                {HOME.featured.cta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MaterialsRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: number) => {
    railRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };
  return (
    <WireSection id="materials" label="Materials" className="pr-surface-rich">
      <div className="mb-8 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-h2 pr-heading">{HOME.materials.heading}</h2>
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Previous materials"
            onClick={() => scrollBy(-1)}
            className="pr-rail-arrow flex h-8 w-8 items-center justify-center rounded-full border border-gunmetal text-silver transition-colors duration-150 ease-out hover:text-platinum"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next materials"
            onClick={() => scrollBy(1)}
            className="pr-rail-arrow flex h-8 w-8 items-center justify-center rounded-full border border-gunmetal text-silver transition-colors duration-150 ease-out hover:text-platinum"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div
        ref={railRef}
        className="pr-rail-mask flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {HOME.materials.captions.map((item, i) => (
          <div key={item.caption} className="w-[240px] shrink-0 snap-start md:w-[320px]">
            <WireImage ratio="1:1" label={`Material 0${i + 1}`} src={portraitAt(i)} />
            <p className="text-caption mt-4 text-silver">{item.caption}</p>
            <p className="text-body mt-3 max-w-[42ch] text-silver">{item.body}</p>
          </div>
        ))}
      </div>
    </WireSection>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const [shownIndex, setShownIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const paused = useRef({ hover: false, offscreen: false });
  const items = HOME.testimonials.items;
  const total = items.length;
  const current = items[shownIndex]!;

  useEffect(() => {
    if (shownIndex === active) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShownIndex(active);
      return;
    }
    setFading(true);
    const t = window.setTimeout(() => {
      setShownIndex(active);
      setFading(false);
    }, 200);
    return () => window.clearTimeout(t);
  }, [active, shownIndex]);

  useEffect(() => {
    const node = sectionRef.current;
    const obs = node
      ? new IntersectionObserver(
          ([e]) => {
            paused.current.offscreen = !e!.isIntersecting;
          },
          { threshold: 0.1 },
        )
      : undefined;
    if (node && obs) obs.observe(node);
    const id = window.setInterval(() => {
      if (paused.current.hover || paused.current.offscreen) return;
      setActive((a) => (a + 1) % total);
    }, 7000);
    return () => {
      window.clearInterval(id);
      obs?.disconnect();
    };
  }, [total]);

  return (
    <WireSection id="testimonials" label="Testimonials" className="pr-surface-rich">
      <h2 className="text-h2 pr-heading mb-10 text-center">{HOME.testimonials.heading}</h2>
      <div
        ref={sectionRef}
        onMouseEnter={() => {
          paused.current.hover = true;
        }}
        onMouseLeave={() => {
          paused.current.hover = false;
        }}
        className="relative mx-auto max-w-[800px] text-center"
      >
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() => setActive((a) => (a - 1 + total) % total)}
          className="pr-icon-btn absolute left-0 top-1/2 -translate-y-1/2"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => setActive((a) => (a + 1) % total)}
          className="pr-icon-btn absolute right-0 top-1/2 -translate-y-1/2"
        >
          <ChevronRight size={20} />
        </button>

        <div className={cn("px-10", fading ? "pr-quote-out" : "pr-quote-in")}>
          <p className="text-h3 mx-auto max-w-[60ch] font-normal">“{current.quote}”</p>
          <span aria-hidden="true" className="mx-auto my-8 block h-px w-10 bg-hairline" />
          <p className="text-caption text-silver">{current.attribution}</p>
        </div>

        <div className="mt-10 flex justify-center gap-3">
          {items.map((t, i) => (
            <button
              key={t.attribution}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === active}
              data-active={i === active ? "true" : "false"}
              onClick={() => setActive(i)}
              className={cn(
                "pr-dot h-1.5 w-1.5 rounded-full",
                i === active ? "bg-electric-purple" : "bg-gunmetal",
              )}
            />
          ))}
        </div>
      </div>
    </WireSection>
  );
}

function Index() {
  return (
    <>
      <Hero />

      {/* 02 */}
      <WireSection id="brand-promise" label="Brand promise">
        <h2 className="text-h2 pr-heading mb-10">{HOME.brandPromise.heading}</h2>
        <div className="pr-in-stagger grid grid-cols-1 gap-10 md:grid-cols-3">
          {HOME.brandPromise.items.map((item) => (
            <div key={item.heading} className="border-t border-hairline pt-6">
              <h3 className="text-h3">{item.heading}</h3>
              <p className="text-body mt-6 max-w-[45ch] text-silver">{item.body}</p>
            </div>
          ))}
        </div>
      </WireSection>

      {/* 03 */}
      <FeaturedWatch />

      {/* 04 */}
      <WireSection id="craftsmanship" label="Craftsmanship" className="pr-surface-rich">
        <div className="flex flex-col items-center py-2 lg:py-8">
          <img
            src={TEMP.watchParts}
            alt="Exploded view of the case, movement, and crystal"
            loading="lazy"
            className="block aspect-square w-[92vw] object-contain object-center md:w-[88vw] lg:w-[min(70vh,640px)] xl:w-[min(78vh,760px)]"
          />
          <h2 className="text-h2 pr-heading mt-12 text-center">{HOME.craftsmanship.heading}</h2>
          <p className="text-body-l mx-auto mt-5 max-w-[60ch] text-center text-silver">
            {HOME.craftsmanship.body}
          </p>
          <div className="mt-12 grid w-full grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
            {HOME.craftsmanship.features.map((f, i) => {
              const Icon = CRAFT_ICONS[f.icon];
              return (
                <div
                  key={f.title}
                  className={cn(
                    "relative flex items-start gap-4 px-0 sm:flex-col sm:items-center sm:gap-3 sm:px-6 sm:text-center",
                    i > 0 &&
                      "sm:before:absolute sm:before:bottom-4 sm:before:left-0 sm:before:top-4 sm:before:w-px sm:before:bg-hairline",
                    i === 2 && "lg:before:block sm:before:hidden",
                  )}
                >
                  <Icon
                    className="mt-0.5 h-7 w-7 shrink-0 text-silver sm:mt-0"
                    aria-hidden="true"
                  />
                  <div className="sm:contents">
                    <h3 className="text-caption text-platinum">{f.title}</h3>
                    <p className="mt-1 max-w-[22ch] text-[12px] leading-[18px] text-silver sm:mt-0">
                      {f.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </WireSection>


      {/* 05 */}
      <WireSection id="collection" label="Collection">
        <div className="mb-10 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-h2 pr-heading">{HOME.collection.heading}</h2>
          <Link
            to="/collection"
            className="text-body border-b border-electric-purple pb-1 text-platinum"
          >
            {HOME.collection.link}
          </Link>
        </div>
        <div className="pr-in-stagger grid grid-cols-2 gap-4 md:gap-6">
          {HOME.collection.tiles.map((c) => (
            <Link
              key={c.slug}
              to="/collection/$slug"
              params={{ slug: c.slug }}
              className="group pr-tile-press block"
            >
              <WireImage
                ratio="4:5"
                label={c.name}
                src={
                  HOME.collection.tiles.indexOf(c) === 0
                    ? TEMP.watchMain
                    : portraitAt(HOME.collection.tiles.indexOf(c))
                }
                className="pr-tile-frame"
              />
              <p className="pr-card-name text-body-l mt-4 inline-block text-pure-white">{c.name}</p>
              <p className="text-body mt-3 text-silver">{c.description}</p>
              <span className="text-caption mt-3 inline-block border-b border-electric-purple pb-1 text-platinum">
                {HOME.collection.exploreLabel}
              </span>
            </Link>
          ))}
        </div>
      </WireSection>

      {/* 06 */}
      <FullBleedSection id="heritage" label="Heritage" className="pr-surface-wash">
        <WireImage ratio="16:9" label="Heritage — motorsport archive" src={TEMP.landscapeSide} />
        <div className="pr-shell mt-14 text-center">
          <h2 className="text-h2 pr-heading">{HOME.heritage.heading}</h2>
          <p className="text-body-l mx-auto mt-6 max-w-[60ch] text-silver">{HOME.heritage.body}</p>
          <Link to="/heritage" className="pr-btn pr-btn-secondary mt-10">
            {HOME.heritage.cta}
          </Link>
        </div>
      </FullBleedSection>

      {/* 07 */}
      <MaterialsRail />

      {/* 08 */}
      <WireSection id="on-the-wrist" label="On the wrist">
        <h2 className="text-h2 pr-heading">{HOME.onTheWrist.heading}</h2>
        <p className="text-body-l mt-6 max-w-[60ch] text-silver">{HOME.onTheWrist.body}</p>
        <div className="mb-10 mt-8">
          <Link to="/shop" className="pr-btn pr-btn-secondary">
            {HOME.onTheWrist.cta}
          </Link>
        </div>
        <div className="pr-in-stagger grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
          <WireImage ratio="4:5" label="On the wrist 01" src={TEMP.portrait1} />
          <WireImage ratio="9:16" label="On the wrist 02" src={TEMP.portraitSide} className="lg:mt-14" />
          <WireImage
            ratio="4:5"
            label="On the wrist 03"
            src={TEMP.portrait2}
            className="col-span-2 lg:col-span-1 lg:mt-28"
          />
        </div>
      </WireSection>

      {/* 09 */}
      <Testimonials />

      {/* 10 */}
      <FullBleedSection id="limited-edition" label="Limited edition" className="pr-surface-wash-strong">
        <div className="relative">
          <WireImage ratio="21:9" label="Limited edition — hero" src={TEMP.heroBg} />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <h2 className="text-h1 pr-heading lg:text-display-l">{HOME.limited.heading}</h2>
            <p className="text-body-l mx-auto mt-6 max-w-[48ch] text-silver">{HOME.limited.body}</p>
            <p className="text-body mt-6 text-silver">{HOME.limited.availability}</p>
            <Link to="/shop" className="pr-btn pr-btn-primary mt-8">
              {HOME.limited.cta}
            </Link>
          </div>
        </div>
      </FullBleedSection>

      {/* 11 */}
      <WireSection id="warranty-service" label="Warranty and service">
        <h2 className="text-h2 pr-heading mb-10">{HOME.warranty.heading}</h2>
        <div className="pr-in-stagger grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {HOME.warranty.items.map((item, i) => {
            const Icon = WARRANTY_ICONS[i] ?? ShieldCheck;
            return (
            <div key={item.title}>
              <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center text-silver">
                <Icon size={32} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="text-h3 mt-6">{item.title}</h3>
              <p className="text-body mt-4 max-w-[40ch] text-silver">{item.body}</p>
            </div>
            );
          })}
        </div>
        <Link to="/warranty-service" className="pr-btn pr-btn-secondary mt-14">
          Warranty and service
        </Link>
      </WireSection>

      <HomeFaq />

      {/* 13 */}
      <FinalCta />
    </>
  );
}

function FinalCta() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
      <section
        id="final-cta"
        aria-label="Final call to action"
        className="pr-section pr-surface-wash"
      >
        <div className="pr-shell">
          <div ref={ref} data-shown={shown} className="pr-container pr-in text-center">
            <WireLabel className="mb-10">Final CTA</WireLabel>
            <h2 className="text-h1 pr-heading lg:text-display-l">{HOME.finalCta.heading}</h2>
            <p className="text-body-l mx-auto mt-6 max-w-[52ch] text-silver">{HOME.finalCta.body}</p>
            <div className="mt-10">
              <Link to="/shop" className="pr-btn pr-btn-primary">
                {HOME.finalCta.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>
  );
}

function HomeFaq() {
  const [open, setOpen] = useState<Record<string, boolean>>({ "faq-0": true });

  const allQuestionsLink = (className: string) => (
    <Link
      to="/contact"
      className={cn(
        "text-body inline-block border-b border-electric-purple pb-1 text-platinum hover:text-pure-white",
        className
      )}
    >
      All questions
    </Link>
  );

  return (
    <WireSection id="faq" label="FAQ" className="pr-surface-rich">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[160px]">
            <h2 className="text-h2 pr-heading">{HOME.faq.heading}</h2>
            <p className="text-body mt-6 max-w-[60ch] text-silver">{HOME.faq.body}</p>
            <div className="mt-8 hidden lg:block">{allQuestionsLink("")}</div>
          </div>
        </div>
        <div className="lg:col-span-7">
          {HOME.faq.items.map((item, i) => (
            <FaqAccordionItem
              key={item.question}
              id={`home-faq-${i}`}
              question={item.question}
              answer={item.answer}
              open={Boolean(open[`faq-${i}`])}
              onToggle={() => setOpen((o) => ({ ...o, [`faq-${i}`]: !o[`faq-${i}`] }))}
              questionWidth="75%"
              paddingClass="py-7"
              headingLevel="h3"
            />
          ))}
          <div className="mt-8 lg:hidden">{allQuestionsLink("w-full text-center")}</div>
        </div>
      </div>
    </WireSection>
  );
}
