import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Ambient, Pill, ShowroomCard } from "@/components/showroom";
import { Eyebrow, LUXE_HEADING, Reveal } from "@/components/luxe";
import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { COLLECTIONS_CONTENT } from "@/content/collections";
import { COLLECTION_TILE } from "@/data/images";
import { collectionCrop, posterCrop } from "@/data/poster-crops";
import { tintFor, tintVars } from "@/data/tints";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/collection/$slug")({
  head: ({ params }) => {
    const c = COLLECTIONS.find((x) => x.slug === params.slug);
    const title = c ? `${c.fullName} — Paul Rohanson` : "Collection — Paul Rohanson";
    const description =
      (c && COLLECTIONS_CONTENT.detail.bySlug[c.slug]?.storyBody) ??
      "A single Paul Rohanson watch collection.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Page,
});

const DETAIL = COLLECTIONS_CONTENT.detail;
const pad = (n: number) => String(n).padStart(2, "0");

function Page() {
  const { slug } = Route.useParams();
  const collection = COLLECTIONS.find((c) => c.slug === slug);

  if (!collection) {
    return (
      <div className="pr-shell flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 style={{ fontWeight: 800 }} className={LUXE_HEADING}>
          {DETAIL.notFound.heading}
        </h1>
        <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-silver">
          {DETAIL.notFound.body}
        </p>
        <Link to="/collection" className="sr-btn mt-8">
          {DETAIL.notFound.button}
        </Link>
      </div>
    );
  }

  const copy = DETAIL.bySlug[collection.slug]!;
  const items = PRODUCTS.filter((p) => p.collectionSlug === collection.slug);
  const others = COLLECTIONS.filter((c) => c.slug !== collection.slug);
  const tint = tintFor(collection.slug);
  const crop = collectionCrop(collection.slug);
  const subtitle =
    collection.fullName !== collection.name
      ? collection.fullName.replace(`${collection.name} — `, "")
      : undefined;

  return (
    <div key={collection.slug} style={tintVars(tint)}>
      {/* 01 HERO — tinted stage, the family photographed together */}
      <section aria-label={collection.fullName} className="md:pr-shell md:pt-6">
        <div className="relative overflow-hidden md:rounded-[28px]">
          <Ambient tint={tint} />
          <span aria-hidden="true" className="pv-watermark">
            {collection.name}
          </span>

          <div className="relative flex flex-col px-5 pb-10 pt-6 md:min-h-[min(calc(100vh-104px),820px)] md:px-10 md:pt-8 lg:px-14">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <Pill tone="accent">Collection</Pill>
                <nav aria-label="Breadcrumb" className="text-[11px] text-ash">
                  <Link to="/" className="hover:text-platinum">
                    Home
                  </Link>
                  <span className="px-2">/</span>
                  <Link to="/collection" className="hover:text-platinum">
                    Collection
                  </Link>
                  <span className="px-2">/</span>
                  <span className="text-silver">{collection.name}</span>
                </nav>
              </div>
              <span className="text-[10px] font-500 uppercase tracking-[0.14em] text-[var(--sr-accent)]">
                {items.length} references
              </span>
            </div>

            <div className="grid flex-1 grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12">
              <div className="pv-copy relative z-10 order-2 lg:order-1 lg:col-span-5">
                <p className="pv-ref">
                  <span aria-hidden="true" className="pv-ref-rule" />
                  Paul Rohanson
                </p>
                <h1 className="pv-title mt-4 text-[60px] md:text-[88px] xl:text-[108px]">
                  <span data-accent="true">{collection.name}</span>
                </h1>
                {subtitle && (
                  <p className="mt-3 font-display text-[14px] uppercase tracking-[0.22em] text-silver">
                    {subtitle}
                  </p>
                )}
                <p className="mt-6 max-w-[36ch] text-[17px] leading-[1.6] text-platinum">
                  {copy.heroBody}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#lineup" className="sr-btn pv-shine">
                    View the watches
                    <ChevronRight size={14} aria-hidden="true" />
                  </a>
                  <a href="#idea" className="sr-btn sr-btn-ghost">
                    {DETAIL.story.heading}
                  </a>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <div className="cl-photo cl-photo-hero" style={crop.frame}>
                  <img
                    width={1000}
                    height={1000}
                    src={COLLECTION_TILE[collection.slug]}
                    alt={`The three ${collection.name} watches`}
                    loading="eager"
                    fetchPriority="high"
                    style={crop.img}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 THE IDEA — heading on the left, the quote set on the right */}
      <section id="idea" aria-labelledby="idea-h" className="relative scroll-mt-24 overflow-hidden">
        <div aria-hidden="true" className="cl-quote-glow" />
        <Reveal className="pr-shell relative py-16 lg:py-24">
          <div className="pr-container grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Eyebrow n="01" label={collection.name} />
              <h2 id="idea-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
                {DETAIL.story.heading}
              </h2>
            </div>
            <figure className="cl-quote-wrap lg:col-span-7">
              <span aria-hidden="true" className="cl-quote-mark">
                “
              </span>
              <blockquote className="cl-quote">
                {copy.storyBody.split(/(?<=\.)\s+/).map((sentence, i) => (
                  <span
                    key={sentence}
                    className="cl-quote-line"
                    data-lead={i === 0 ? "true" : undefined}
                  >
                    {sentence}{" "}
                  </span>
                ))}
              </blockquote>
              <figcaption className="cl-quote-sign">
                <span aria-hidden="true" className="cl-quote-diamond" />
                The {collection.name} collection
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </section>

      {/* 03 LINE-UP */}
      <section
        id="lineup"
        aria-labelledby="lineup-h"
        className="pr-shell scroll-mt-24 pb-20 lg:pb-28"
      >
        <Reveal className="pr-container">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div>
              <Eyebrow n="02" label={`${items.length} references`} />
              <h2 id="lineup-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
                {DETAIL.grid.heading}
              </h2>
            </div>
            <Link
              to="/shop"
              search={{ collection: collection.slug }}
              className="inline-flex items-center gap-1 pb-2 text-[11px] uppercase tracking-[0.12em] text-platinum hover:text-[var(--sr-accent)]"
            >
              Shop {collection.name} <ChevronRight size={12} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {items.map((p) => (
              <ShowroomCard key={p.slug} product={p} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* 04 DESIGN DETAILS — a dial close-up from each reference */}
      <section aria-labelledby="details-h" className="relative overflow-hidden">
        <div aria-hidden="true" className="cl-wash cl-wash-left" />
        <div className="pr-shell relative py-20 lg:py-28">
          <Reveal className="pr-container">
            <Eyebrow n="03" label="Up close" />
            <h2 id="details-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
              {DETAIL.details.heading}
            </h2>
            <ol className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
              {copy.details.map((d, i) => {
                const p = items[i % items.length]!;
                return (
                  <li key={d.title} className={cn("cl-detail", i === 1 && "md:mt-14")}>
                    <div className="cl-loupe">
                      <span aria-hidden="true" className="pv-orbit">
                        <span className="pv-orbit-dot" />
                      </span>
                      <div className="cl-loupe-img">
                        {p.photo && (
                          <img
                            width={1000}
                            height={1000}
                            src={p.photo}
                            alt={`${p.name} — ${d.title.toLowerCase()}`}
                            loading="lazy"
                            style={posterCrop(p.slug, "macro")}
                          />
                        )}
                      </div>
                    </div>
                    <p className="sr-ref mt-8">
                      {pad(i + 1)} · {p.name}
                    </p>
                    <h3 className="mt-2 font-display text-[20px] font-700 uppercase tracking-[0.04em] text-pure-white">
                      {d.title}
                    </h3>
                    <p className="mx-auto mt-2 max-w-[30ch] text-[14px] leading-[1.7] text-silver">
                      {d.body}
                    </p>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 05 OTHER COLLECTIONS */}
      <section aria-labelledby="others-h" className="pr-shell py-20 lg:py-28">
        <Reveal className="pr-container">
          <Eyebrow n="04" label="Keep exploring" />
          <h2 id="others-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
            {DETAIL.related.heading}
          </h2>
          <ul className="mt-10 border-t border-white/[0.08]">
            {others.map((c) => {
              const oc = collectionCrop(c.slug);
              return (
                <li key={c.slug} style={tintVars(tintFor(c.slug))}>
                  <Link to="/collection/$slug" params={{ slug: c.slug }} className="cl-other">
                    <span className="cl-other-thumb" style={oc.frame}>
                      <img
                        width={1000}
                        height={1000}
                        src={COLLECTION_TILE[c.slug]}
                        alt=""
                        loading="lazy"
                        style={oc.img}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="cl-other-name">{c.name}</span>
                      <span className="mt-1 block text-[13.5px] leading-[1.6] text-silver">
                        {COLLECTIONS_CONTENT.index.tiles[c.slug]?.description}
                      </span>
                    </span>
                    <span className="sr-round shrink-0" aria-hidden="true">
                      <ChevronRight size={16} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </section>

      {/* 06 CLOSER — "Find your Echelon": the three references, one tap away */}
      <section
        aria-labelledby="closer-h"
        className="relative overflow-hidden border-t border-white/[0.06]"
      >
        <Ambient tint={tint} />
        <span aria-hidden="true" className="pv-watermark cl-closer-mark">
          {collection.name}
        </span>
        <Reveal className="pr-shell relative flex flex-col items-center py-20 text-center lg:py-28">
          <p className="pv-ref justify-center">
            <span aria-hidden="true" className="pv-ref-rule" />
            {items.length} references
            <span aria-hidden="true" className="pv-ref-rule" />
          </p>
          <h2 id="closer-h" className="pv-title mt-5 text-[40px] md:text-[64px] xl:text-[76px]">
            <span className="block">{DETAIL.cta.lead}</span>
            <span className="block" data-accent="true">
              {collection.name}
            </span>
          </h2>
          <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.7] text-silver">
            {COLLECTIONS_CONTENT.index.tiles[collection.slug]?.description}
          </p>

          <ul className="mt-12 flex flex-wrap justify-center gap-6 md:gap-10">
            {items.map((p) => (
              <li key={p.slug}>
                <Link to="/product/$slug" params={{ slug: p.slug }} className="cl-pick">
                  <span className="cl-pick-window">
                    {p.photo && (
                      <img
                        src={p.photo}
                        alt=""
                        width={1000}
                        height={1000}
                        loading="lazy"
                        style={posterCrop(p.slug, "hero")}
                      />
                    )}
                  </span>
                  <span className="cl-pick-name">
                    {p.name.split(" ").slice(1).join(" ") || p.name}
                  </span>
                  <span className="cl-pick-ref">
                    {p.ref} · {p.finish}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              search={{ collection: collection.slug }}
              className="sr-btn pv-shine h-12 px-8"
            >
              {DETAIL.cta.shopOne} {collection.name}
              <ChevronRight size={14} aria-hidden="true" />
            </Link>
            <Link to="/shop" className="sr-btn sr-btn-ghost h-12 px-7">
              {DETAIL.cta.button}
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
