import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Minus,
  Plus,
  ChevronRight,
  Gauge,
  PackageCheck,
  Search,
  Share2,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import { WireImage } from "@/components/wire";
import { cn } from "@/lib/utils";
import { formatPHP, useCart } from "@/context/cart";
import { PRODUCTS, TBC, type Product } from "@/data/products";
import { PRODUCT_EXPLODED } from "@/data/images";
import { AnatomyExplode } from "@/components/AnatomyExplode";
import { PRODUCT } from "@/content/product";
import { Ambient, Pill, ShowroomCard, WatchMotion } from "@/components/showroom";
import { FINISH_SWATCH, tintFor, tintVars } from "@/data/tints";
import { posterCrop } from "@/data/poster-crops";
import { Eyebrow, Reveal } from "@/components/luxe";
import { PhoneFold } from "@/components/PhoneFold";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const product = PRODUCTS.find((p) => p.slug === params.slug);
    const title = product
      ? `${product.name} (${product.ref}) — Paul Rohanson`
      : "Watch not found — Paul Rohanson";
    const description = product
      ? `${product.fullName}. ${product.description} ${product.movement}, ${product.waterResistance} water resistance.`
      : "This timepiece could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

const STRAPS = ["Premium leather"];
const SIZES = ["[TBC]"];

const PV_HEADING =
  "font-display text-[30px] uppercase !leading-[0.98] text-pure-white md:text-[38px] lg:text-[44px]";

/** Icons for PRODUCT.description.steps, in order: assembled, regulated, delivered. */
const JOURNEY_ICONS = [Wrench, Gauge, PackageCheck];

/** Step titles get the accent colour where they appear inside the statement. */
function statementParts(text: string): { text: string; accent: boolean }[] {
  const words = PRODUCT.description.steps.map((s) => s.title.toLowerCase());
  return text
    .split(new RegExp(`(${words.join("|")})`, "i"))
    .filter(Boolean)
    .map((part) => ({ text: part, accent: words.includes(part.toLowerCase()) }));
}

function ProductPage() {
  const { slug } = Route.useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) return <NotFound />;
  return <ProductView key={product.slug} product={product} />;
}

function NotFound() {
  return (
    <div className="pr-shell flex min-h-[60vh] flex-col items-center justify-center py-40 text-center">
      <h1 className="pr-heading text-h2 text-platinum">{PRODUCT.notFound.heading}</h1>
      <p className="text-body mt-3 text-silver">{PRODUCT.notFound.body}</p>
      <Link to="/shop" className="pr-btn pr-btn-primary mt-8">
        {PRODUCT.notFound.button}
      </Link>
    </div>
  );
}

function ProductView({ product }: { product: Product }) {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const tint = tintFor(product.collectionSlug);
  const [shared, setShared] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  // sold ready to wear: the standard strap; the buyer picks only how many
  const strap = STRAPS[0]!;
  const size = SIZES[0]!;
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const related = useMemo(() => {
    const same = PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.collectionSlug === product.collectionSlug,
    );
    const others = PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.collectionSlug !== product.collectionSlug,
    );
    return [...same, ...others].slice(0, 4);
  }, [product]);

  const cartLine = () => ({
    id: `${product.slug}-${strap}-${size}`,
    name: product.name,
    ref: product.ref,
    // the case size is still unconfirmed ([TBC]); leave it off the cart line until it is real
    variant: size === TBC ? strap : `${strap} / ${size}`,
    price: product.price,
    qty,
    image: product.images[0]!,
  });

  const onAdd = () => {
    addItem(cartLine());
    setAdded(true);
    // on phone the button's "Added" is enough: the cart panel would cover the page
    if (window.matchMedia("(min-width: 768px)").matches) setDrawer(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  const onShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShared(true);
      window.setTimeout(() => setShared(false), 2000);
    } catch {
      /* user cancelled share sheet */
    }
  };

  const onBuyNow = () => {
    addItem(cartLine());
    navigate({ to: "/checkout" });
  };

  return (
    <div>
      {/* 01 SHOWROOM HERO */}
      <section aria-label={product.name} className="md:pr-shell md:pt-6" style={tintVars(tint)}>
        <div className="relative overflow-hidden md:rounded-[28px]">
          <Ambient tint={tint} />
          {/* outlined model name drifting behind everything */}
          <span aria-hidden="true" className="pv-watermark">
            {variantName(product)}
          </span>

          <div className="relative flex h-full flex-col px-5 pb-8 pt-3 md:min-h-[min(calc(100vh-104px),860px)] md:px-10 md:pt-4 lg:px-14">
            {/* top row */}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <Pill tone={product.limited ? "accent" : "muted"}>
                  {product.limited ? "Limited edition" : product.collection}
                </Pill>
                <nav aria-label="Breadcrumb" className="text-[11px] text-ash">
                  <Link to="/shop" className="hover:text-platinum">
                    Shop
                  </Link>
                  <span className="px-2">/</span>
                  <Link
                    to="/collection/$slug"
                    params={{ slug: product.collectionSlug }}
                    className="hover:text-platinum"
                  >
                    {product.collection}
                  </Link>
                </nav>
              </div>
              <span
                className="flex items-center gap-2 text-[10px] font-500 uppercase tracking-[0.14em]"
                style={{ color: product.inStock ? "var(--sr-accent)" : "var(--color-ash)" }}
              >
                {product.inStock && <span aria-hidden="true" className="pv-live-dot" />}
                {product.inStock ? "In stock" : "Out of stock"}
              </span>
            </div>

            {/* body */}
            <div className="relative grid flex-1 grid-cols-1 items-center gap-6 py-5 md:gap-10 md:py-6 lg:grid-cols-12">
              {/* left: copy */}
              <div className="pv-copy relative z-10 order-2 lg:order-1 lg:col-span-4">
                <p className="pv-ref">
                  <span aria-hidden="true" className="pv-ref-rule" />
                  {product.ref}
                </p>
                <h1 className="pv-title mt-4 text-[48px] md:text-[64px] xl:text-[76px]">
                  {product.name.split(" ").map((w, i) => (
                    <span key={w} className="block" data-accent={i > 0 ? "true" : undefined}>
                      {w}
                    </span>
                  ))}
                </h1>
                <p className="mt-6 max-w-[38ch] text-[14px] leading-[1.7] text-silver">
                  {product.description}
                </p>
                <p className="mt-6 font-display text-[20px] tracking-[0.02em] text-pure-white">
                  {formatPHP(product.price)}
                </p>
                <div className="pv-actions mt-5">
                  {product.inStock ? (
                    <>
                      <div className="pv-qty-row">
                        <span className="sr-label">Quantity</span>
                        <div className="pv-qty" role="group" aria-label="Quantity">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            disabled={qty <= 1}
                            onClick={() => setQty((q) => Math.max(1, q - 1))}
                          >
                            <Minus size={14} aria-hidden="true" />
                          </button>
                          <span aria-live="polite">{qty}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            disabled={qty >= 5}
                            onClick={() => setQty((q) => Math.min(5, q + 1))}
                          >
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <div className="pv-buy">
                        <button type="button" onClick={onAdd} className="sr-btn pv-shine">
                          {added ? (
                            <>
                              <Check size={14} aria-hidden /> Added
                            </>
                          ) : (
                            "Add to cart"
                          )}
                        </button>
                        <button type="button" onClick={onBuyNow} className="sr-btn sr-btn-ghost">
                          Buy now
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <button type="button" disabled className="sr-btn">
                        Out of stock
                      </button>
                      <button
                        type="button"
                        className="text-[11px] uppercase tracking-[0.12em] text-silver underline underline-offset-4 hover:text-platinum"
                      >
                        Notify me
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* centre: the watch photo, unframed */}
              <div className="order-1 flex justify-center lg:order-2 lg:col-span-7">
                <div className="pv-stage">
                  <div aria-hidden="true" className="pv-stage-glow" />
                  <WatchMotion float tilt={8} className="pv-porthole-wrap">
                    <button
                      type="button"
                      onClick={() => setLightbox(true)}
                      aria-label={`Zoom ${product.name}`}
                      className="pv-porthole"
                    >
                      {product.photo ? (
                        <img
                          src={product.photo}
                          alt={`${product.name} — front view`}
                          loading="eager"
                          fetchPriority="high"
                          style={posterCrop(product.slug, "hero")}
                        />
                      ) : (
                        <WireImage
                          ratio="1:1"
                          fill
                          label={`${product.name} — front view`}
                          src={undefined}
                        />
                      )}
                    </button>
                  </WatchMotion>
                </div>
              </div>

              {/* right: icon rail */}
              <div className="order-3 flex justify-center gap-3 lg:col-span-1 lg:flex-col lg:items-end lg:justify-end lg:self-end">
                <button
                  type="button"
                  onClick={onShare}
                  aria-label={shared ? "Link copied" : "Share"}
                  data-active={shared ? "true" : undefined}
                  className="sr-round"
                >
                  {shared ? <Check size={16} /> : <Share2 size={16} />}
                </button>
                <button
                  type="button"
                  onClick={() => setLightbox(true)}
                  aria-label="Zoom image"
                  className="sr-round"
                >
                  <Search size={16} />
                </button>
              </div>
            </div>

            {/* scroll cue */}
            <a href="#story" className="pv-cue mx-auto flex" aria-label="Scroll to details">
              <span>Explore</span>
              <span aria-hidden="true" className="pv-cue-line" />
            </a>
          </div>
        </div>

        {/* 02 STORY STRIP — the promise set large, then its three steps on a line */}
        <Reveal id="story" className="pv-story mx-5 mt-6 scroll-mt-28 md:mx-0">
          <span aria-hidden="true" className="pv-story-mark">
            {product.ref}
          </span>
          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <Eyebrow label={`The ${product.collection} collection`} />
              <p className="mt-5 font-display text-[22px] uppercase leading-[1.05] tracking-[0.02em] text-pure-white md:text-[26px]">
                {product.name}
              </p>
              <p className="sr-ref mt-2">{product.ref}</p>
              <p className="mt-5 flex items-center gap-2 text-[12px] text-silver">
                <span
                  aria-hidden="true"
                  className="pv-story-swatch"
                  style={{ background: FINISH_SWATCH[product.finish] ?? "#555" }}
                />
                {product.finish} finish · {product.strap}
              </p>
            </div>
            <p className="pv-statement max-md:hidden md:col-span-8">
              {statementParts(PRODUCT.description.shared).map((part, i) =>
                part.accent ? (
                  <span key={i} className="pv-statement-accent">
                    {part.text}
                  </span>
                ) : (
                  part.text
                ),
              )}
            </p>
          </div>

          <PhoneFold
            title="How it reaches you"
            hint={PRODUCT.description.steps.map((s) => s.title).join(" · ")}
            className="mt-8 md:mt-16"
          >
            {/* on phone the statement lives inside the fold */}
            <p className="mb-8 text-[15px] leading-[1.65] text-platinum/85 md:hidden">
              {PRODUCT.description.shared}
            </p>
            <ol className="pv-journey relative">
              {PRODUCT.description.steps.map((step, i) => {
                const Icon = JOURNEY_ICONS[i] ?? Check;
                return (
                  <li key={step.title} className="pv-journey-step" style={{ ["--i" as string]: i }}>
                    <span aria-hidden="true" className="pv-journey-node">
                      <Icon size={17} strokeWidth={1.6} />
                    </span>
                    <p className="sr-ref mt-5">Step {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1.5 font-display text-[18px] font-700 uppercase tracking-[0.04em] text-pure-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[30ch] text-[13.5px] leading-[1.65] text-silver">
                      {step.body}
                    </p>
                  </li>
                );
              })}
            </ol>
          </PhoneFold>
        </Reveal>
      </section>

      {/* 04 SPECIFICATIONS — key facts, then grouped ruled lists */}
      <section aria-labelledby="specs-h" className="pr-shell pt-24" style={tintVars(tint)}>
        <Reveal className="pr-container">
          <Eyebrow n="01" label="Details" />
          <h2 id="specs-h" style={{ fontWeight: 800 }} className={cn(PV_HEADING, "mt-4")}>
            Specifications
          </h2>

          <PhoneFold
            title="Overview"
            hint="Reference, collection, finish"
            className="mt-8 md:mt-10"
          >
            <dl className="pv-facts grid grid-cols-2 md:grid-cols-4">
              {[
                ["Reference", product.ref],
                ["Collection", product.collection],
                ["Finish", product.finish],
                ["Water resistance", product.waterResistance],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="sr-label">{k}</dt>
                  <dd className="mt-2 font-display text-[18px] uppercase text-pure-white md:text-[22px]">
                    <SpecValue value={v!} />
                  </dd>
                </div>
              ))}
            </dl>
          </PhoneFold>

          <div className="mt-0 grid grid-cols-1 gap-0 md:mt-12 md:grid-cols-3 md:gap-12">
            {specGroups(product).map((g) => (
              <PhoneFold key={g.title} title={g.title}>
                <h3 className="sr-label text-platinum max-md:hidden">{g.title}</h3>
                <dl className="md:mt-4">
                  {g.rows.map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-baseline justify-between gap-6 border-b border-white/[0.06] py-3.5 text-[13px]"
                    >
                      <dt className="text-silver">{k}</dt>
                      <dd className="text-right text-platinum">
                        <SpecValue value={v} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </PhoneFold>
            ))}
          </div>
          {specRows(product).some(([, v]) => v === TBC) && (
            <p className="mt-6 text-[12px] text-ash">
              Values marked “to be confirmed” are being finalised and will be published before
              release.
            </p>
          )}
        </Reveal>
      </section>

      {/* 05 MOVEMENT + MATERIALS — one photo, then typographic notes */}
      <section aria-labelledby="movement-h" className="pr-shell pt-24" style={tintVars(tint)}>
        <Reveal className="pr-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="pv-macro-wrap">
              <span aria-hidden="true" className="pv-orbit">
                <span className="pv-orbit-dot" />
              </span>
              <div className="pv-macro" aria-hidden={!product.photo}>
                {product.photo && (
                  <img
                    style={posterCrop(product.slug, "macro")}
                    src={product.photo}
                    alt={`${product.name} — dial and movement`}
                    loading="lazy"
                  />
                )}
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Eyebrow n="02" label={`Inside ${product.ref}`} />
            <h2 id="movement-h" style={{ fontWeight: 800 }} className={cn(PV_HEADING, "mt-4")}>
              {PRODUCT.movement.heading}
            </h2>
            <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-silver">
              {PRODUCT.movement.body}
            </p>
            <p className="mt-6 font-display text-[18px] uppercase tracking-[0.02em] text-[var(--sr-accent)]">
              {product.movement}
            </p>

            <h3 className="sr-label mt-14 text-platinum">{PRODUCT.materials.heading}</h3>
            <ol className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PRODUCT.materials.items.map((m, i) => (
                <li key={m.caption} className="pv-material">
                  <span className="sr-ref">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-display text-[15px] font-700 uppercase tracking-[0.04em] text-pure-white">
                    {m.caption}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.65] text-silver">{m.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* 05b ANATOMY — exploded view, for watches that have one */}
      {PRODUCT_EXPLODED[product.slug] && (
        <section
          aria-labelledby="anatomy-h"
          className="relative overflow-hidden pt-24"
          style={tintVars(tint)}
        >
          <div aria-hidden="true" className="pv-anatomy-glow" />
          <div className="pr-shell relative">
            <Reveal className="pr-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <Eyebrow label="Anatomy" />
                <h2 id="anatomy-h" style={{ fontWeight: 800 }} className={cn(PV_HEADING, "mt-4")}>
                  Built in layers
                </h2>
                <p className="mt-5 max-w-[36ch] text-[15px] leading-[1.7] text-silver">
                  The {product.name}, taken apart: bezel, sapphire crystal, dial, movement, case and
                  strap, each made to be seen.
                </p>
              </div>
              <figure className="pv-anatomy lg:col-span-8">
                {/* opens full size: the labels are part of the image and get small on phones */}
                <a
                  href={PRODUCT_EXPLODED[product.slug]!.src}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Open the ${product.name} exploded view full size (new tab)`}
                >
                  <AnatomyExplode
                    view={PRODUCT_EXPLODED[product.slug]!}
                    alt={`Exploded view of the ${product.name}: bezel, sapphire crystal, dial, automatic movement, case and strap, each labelled`}
                  />
                </a>
                <figcaption className="lg:hidden">Tap to view full size</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
      )}

      {/* 06 DIMENSIONS — only once real measurements are supplied */}
      {dimensions(product).length > 0 && (
        <section aria-labelledby="dims-h" className="pr-shell pt-24">
          <div className="pr-container">
            <h2 id="dims-h" style={{ fontWeight: 800 }} className={PV_HEADING}>
              {PRODUCT.dimensions.heading}
            </h2>
            <dl className="mt-10 grid grid-cols-2 gap-8 border-y border-white/[0.08] py-8 md:grid-cols-4">
              {dimensions(product).map(([k, v]) => (
                <div key={k}>
                  <dt className="sr-label">{k}</dt>
                  <dd className="mt-2 font-display text-[32px] text-pure-white md:text-[40px]">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* 07 SHIPPING & WARRANTY — two ruled columns */}
      <section className="pr-shell pt-24" style={tintVars(tint)}>
        <Reveal className="pr-container grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-10 md:grid-cols-2 md:gap-14">
          {PRODUCT.accordions.map((a, i) => {
            const Icon = i === 0 ? Truck : ShieldCheck;
            return (
              <div key={a.title} className="flex gap-5">
                <span className="sr-round shrink-0" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <div>
                  <h3 className="font-display text-[15px] font-700 uppercase tracking-[0.04em] text-pure-white">
                    {a.title}
                  </h3>
                  <p className="mt-2 max-w-[48ch] text-[13.5px] leading-[1.7] text-silver">
                    {a.body}
                  </p>
                  {i === 1 && (
                    <Link
                      to="/warranty-service"
                      className="mt-3 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-platinum hover:text-[var(--sr-accent)]"
                    >
                      Warranty and service <ChevronRight size={12} aria-hidden />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </Reveal>
      </section>

      {/* 08 REVIEWS — summary column, ruled list */}
      <section aria-labelledby="reviews-h" className="pr-shell py-24" style={tintVars(tint)}>
        <Reveal className="pr-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Eyebrow n="03" label="Owners" />
            <h2 id="reviews-h" style={{ fontWeight: 800 }} className={cn(PV_HEADING, "mt-4")}>
              {PRODUCT.reviews.heading}
            </h2>
            <div className="mt-8 flex items-center gap-5">
              {/* ring fills to the average: 4.8 of 5 = 96% */}
              <span className="pv-rating" style={{ ["--pct" as string]: "96%" }}>
                <span style={{ fontWeight: 800 }}>4.8</span>
              </span>
              <div>
                <Stars value={5} />
                <p className="mt-1.5 text-[12px] text-silver">{PRODUCT.reviews.summary}</p>
              </div>
            </div>
            <div className="mt-8">
              {[
                ["5", 18],
                ["4", 4],
                ["3", 1],
                ["2", 1],
                ["1", 0],
              ].map(([label, count]) => (
                <div key={label as string} className="flex items-center gap-4 py-1.5">
                  <span className="w-3 text-[12px] text-silver">{label}</span>
                  <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-[var(--sr-accent)]"
                      style={{ width: `${((count as number) / 24) * 100}%` }}
                    />
                  </div>
                  <span className="w-6 text-right text-[12px] text-ash">{count}</span>
                </div>
              ))}
            </div>
            <button type="button" className="sr-btn sr-btn-ghost mt-8">
              Write a review
            </button>
          </div>

          <div className="lg:col-span-8">
            <ul className="border-t border-white/[0.08]">
              {PRODUCT.reviews.items.map((r) => (
                <li
                  key={r.title}
                  className="pv-review grid grid-cols-1 gap-4 border-b border-white/[0.08] py-8 sm:grid-cols-[180px_1fr] sm:gap-8"
                >
                  <div className="flex items-center gap-3 sm:items-start">
                    <span className="pv-avatar" aria-hidden="true">
                      {initialsOf(r.author)}
                    </span>
                    <div>
                      <p className="text-[13px] text-platinum">{r.author}</p>
                      <p className="mt-0.5 text-[11px] text-ash">Verified purchase</p>
                    </div>
                  </div>
                  <div>
                    <Stars value={5} />
                    <p className="mt-3 font-display text-[17px] uppercase tracking-[0.02em] text-pure-white">
                      {r.title}
                    </p>
                    <p className="mt-2 max-w-[60ch] text-[14px] leading-[1.7] text-silver">
                      {r.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <button type="button" className="sr-btn sr-btn-ghost mt-8">
              {PRODUCT.reviews.button}
            </button>
          </div>
        </Reveal>
      </section>

      {/* 09 RELATED */}
      <section className="pr-shell pb-24">
        <Reveal className="pr-container">
          <Eyebrow n="04" label="Keep exploring" />
          <h2 style={{ fontWeight: 800 }} className={cn(PV_HEADING, "mt-4")}>
            {PRODUCT.related.heading}
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {related.map((p) => (
              <ShowroomCard key={p.slug} product={p} />
            ))}
          </div>
        </Reveal>
      </section>

      {lightbox && (
        <Lightbox photo={product.photo} name={product.name} onClose={() => setLightbox(false)} />
      )}
      {drawer && <CartDrawer onClose={() => setDrawer(false)} />}
    </div>
  );
}

/* ---------------- Pieces ---------------- */

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          className={i <= value ? "fill-platinum text-platinum" : "text-gunmetal"}
          aria-hidden
        />
      ))}
    </div>
  );
}

function useFocusTrap(onClose: () => void, extraKeys?: (e: KeyboardEvent) => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    node?.querySelector<HTMLElement>("button, [href], input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      extraKeys?.(e);
      if (e.key !== "Tab" || !node) return;
      const items = Array.from(
        node.querySelectorAll<HTMLElement>("button, [href], input:not([type=hidden])"),
      ).filter((el) => !el.hasAttribute("disabled"));
      if (!items.length) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, extraKeys]);
  return ref;
}

/** Full-screen view of this watch's own photo — nothing else to page through. */
function Lightbox({
  photo,
  name,
  onClose,
}: {
  photo?: string | undefined;
  name: string;
  onClose: () => void;
}) {
  const ref = useFocusTrap(onClose);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${name} photo`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/96 p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button
        type="button"
        aria-label="Close image viewer"
        onClick={onClose}
        className="sr-round absolute right-6 top-6"
      >
        <X size={20} />
      </button>
      {photo ? (
        <img
          src={photo}
          alt={name}
          className="max-h-[88vh] max-w-full rounded-[20px] object-contain"
        />
      ) : (
        <WireImage ratio="1:1" label={name} src={undefined} className="h-[80vh] w-auto" />
      )}
    </div>
  );
}

function CartDrawer({ onClose }: { onClose: () => void }) {
  const { items, subtotal } = useCart();
  const ref = useFocusTrap(onClose);

  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-obsidian/80" onClick={onClose} aria-hidden />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
        className="absolute right-0 top-0 flex h-full w-full max-w-[400px] flex-col border-l border-hairline bg-rich-black"
      >
        <div className="flex items-center justify-between border-b border-hairline p-5">
          <span className="text-body text-platinum">Cart</span>
          <button type="button" aria-label="Close cart" onClick={onClose} className="pr-icon-btn">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="text-caption text-silver">Your cart is empty.</p>
          ) : (
            items.map((i) => (
              <div key={i.id} className="flex gap-4 border-b border-hairline py-4">
                <div className="w-16 shrink-0">
                  <WireImage
                    ratio="1:1"
                    fill
                    label={i.name}
                    src={PRODUCTS.find((p) => i.id.startsWith(p.slug))?.photo}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-body text-pure-white">{i.name}</p>
                  <p className="text-caption text-ash">{i.ref}</p>
                  <p className="text-caption text-silver">{i.variant}</p>
                  <p className="text-caption mt-1 text-platinum">
                    {i.qty} × {formatPHP(i.price)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-hairline p-5">
          <div className="flex items-center justify-between">
            <span className="text-caption text-silver">Subtotal</span>
            <span className="text-body text-platinum">{formatPHP(subtotal)}</span>
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <Link to="/cart" onClick={onClose} className="pr-btn pr-btn-secondary w-full">
              View cart
            </Link>
            <Link to="/checkout" onClick={onClose} className="pr-btn pr-btn-primary w-full">
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/** "ODA Aethereum" → "Aethereum": the word set large behind the hero. */
const variantName = (p: Product) => p.name.split(" ").slice(1).join(" ") || p.name;

/** Spec table grouped for the three columns under the key facts. */
function specGroups(p: Product): { title: string; rows: [string, string][] }[] {
  return [
    {
      title: "Case",
      rows: [
        ["Material", p.material],
        ["Size", p.caseSize],
        ["Thickness", p.caseThickness],
        ["Crystal", p.crystal],
      ],
    },
    {
      title: "Movement",
      rows: [
        ["Type", p.movement],
        ["Calibre", p.calibre],
        ["Power reserve", p.powerReserve],
      ],
    },
    {
      title: "Dial and strap",
      rows: [
        ["Dial", p.dial],
        ["Markers and hands", p.markers],
        ["Strap", p.strap],
        ["Lug width", p.lugWidth],
        ["Clasp", p.clasp],
        ["Weight", p.weight],
      ],
    },
  ];
}

/** Measurements that have real values; the Dimensions section hides while this is empty. */
function dimensions(p: Product): [string, string][] {
  return (
    [
      ["Case size", p.caseSize],
      ["Thickness", p.caseThickness],
      ["Lug width", p.lugWidth],
      ["Weight", p.weight],
    ] as [string, string][]
  ).filter(([, v]) => v && v !== TBC);
}

function SpecValue({ value }: { value: string }) {
  return value === TBC ? <span className="text-ash">To be confirmed</span> : <>{value}</>;
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0] ?? "")
    .join("")
    .replace(/[^a-z]/gi, "")
    .slice(0, 2)
    .toUpperCase();

function specRows(p: Product): [string, string][] {
  return [
    ["Reference", p.ref],
    ["Collection", p.collection],
    ["Finish", p.finish],
    ["Movement", p.movement],
    ["Calibre", p.calibre],
    ["Power reserve", p.powerReserve],
    ["Case material", p.material],
    ["Case size", p.caseSize],
    ["Case thickness", p.caseThickness],
    ["Crystal", p.crystal],
    ["Dial", p.dial],
    ["Markers and hands", p.markers],
    ["Water resistance", p.waterResistance],
    ["Strap", p.strap],
    ["Lug width", p.lugWidth],
    ["Clasp", p.clasp],
    ["Weight", p.weight],
  ];
}
