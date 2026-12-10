import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Ambient } from "@/components/showroom";
import { Eyebrow, Reveal } from "@/components/luxe";
import { CollectionBands } from "@/components/CollectionBands";
import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { COLLECTIONS_CONTENT } from "@/content/collections";
import { COLLECTION_TILE } from "@/data/images";
import { collectionCrop } from "@/data/poster-crops";
import { DEFAULT_TINT, FINISH_SWATCH, tintFor, tintVars } from "@/data/tints";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/collection/")({
  head: () => ({
    meta: [
      { title: "Collections — Paul Rohanson" },
      { name: "description", content: "Explore Paul Rohanson watch collections." },
      { property: "og:title", content: "Collections — Paul Rohanson" },
      { property: "og:description", content: "Explore Paul Rohanson watch collections." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The collections as three "chapters": a frameless photograph of the family
 * on one side, a large numeral, the name and its three references on the
 * other, alternating sides down the page. Each chapter carries its own tint.
 */
function Page() {
  const copy = COLLECTIONS_CONTENT.index;
  return (
    <div className="relative isolate overflow-hidden pb-24 lg:pb-32">
      {/* ── Intro ── */}
      <section className="relative" style={tintVars(DEFAULT_TINT)}>
        <Ambient tint={DEFAULT_TINT} className="-z-10" />
        <div className="pr-shell pb-10 pt-14 lg:pb-16 lg:pt-20">
          <div className="pr-container">
            <nav aria-label="Breadcrumb" className="sr-label">
              <Link to="/" className="transition-colors duration-200 hover:text-platinum">
                Home
              </Link>
              <span className="px-2">/</span>
              <span className="text-silver">Collection</span>
            </nav>
            <div className="pv-copy mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <h1 className="pv-title text-[44px] md:text-[80px] lg:col-span-8 xl:text-[104px]">
                {copy.heading.split(" ").map((w, i) => (
                  <span key={w} className="block" data-accent={i > 0 ? "true" : undefined}>
                    {w}
                  </span>
                ))}
              </h1>
              <div className="lg:col-span-4 lg:pb-3">
                <p className="text-[15px] leading-[1.7] text-silver">{copy.body}</p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {COLLECTIONS.map((c, i) => (
                    <li key={c.slug}>
                      <a href={`#${c.slug}`} className="cl-jump" style={tintVars(tintFor(c.slug))}>
                        <span>{pad(i + 1)}</span>
                        {c.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Phone only: the collections as stacked bands, each opening its page ── */}
      <CollectionBands />

      {/* ── Chapters ── */}
      {COLLECTIONS.map((c, i) => {
        const items = PRODUCTS.filter((p) => p.collectionSlug === c.slug);
        const crop = collectionCrop(c.slug);
        const flip = i % 2 === 1;
        const tint = tintFor(c.slug);
        return (
          <section
            key={c.slug}
            id={c.slug}
            aria-labelledby={`cl-${c.slug}`}
            className="relative scroll-mt-24"
            style={tintVars(tint)}
          >
            <div
              aria-hidden="true"
              className={cn("cl-wash", flip ? "cl-wash-left" : "cl-wash-right")}
            />
            <div className="pr-shell relative py-14 lg:py-24">
              <Reveal className="pr-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {/* photograph */}
                <Link
                  to="/collection/$slug"
                  params={{ slug: c.slug }}
                  aria-label={`Explore ${c.fullName}`}
                  className={cn("cl-photo-link block lg:col-span-7", flip && "lg:order-2")}
                >
                  <div className="cl-photo" style={crop.frame}>
                    <img
                      width={1000}
                      height={1000}
                      src={COLLECTION_TILE[c.slug]}
                      alt={`The three ${c.name} watches`}
                      loading={i === 0 ? "eager" : "lazy"}
                      style={crop.img}
                    />
                  </div>
                </Link>

                {/* copy */}
                <div className={cn("relative lg:col-span-5", flip && "lg:order-1")}>
                  <span aria-hidden="true" className="cl-numeral">
                    {pad(i + 1)}
                  </span>
                  <Eyebrow n={pad(i + 1)} label={`${items.length} references`} />
                  <h2 id={`cl-${c.slug}`} className="pv-title mt-4 text-[52px] md:text-[72px]">
                    <span data-accent="true">{c.name}</span>
                  </h2>
                  {c.fullName !== c.name && (
                    <p className="mt-2 font-display text-[13px] uppercase tracking-[0.2em] text-silver">
                      {c.fullName.replace(`${c.name} — `, "")}
                    </p>
                  )}
                  <p className="mt-6 max-w-[40ch] text-[16px] leading-[1.7] text-platinum">
                    {copy.tiles[c.slug]?.description}
                  </p>

                  <ul className="mt-8 border-t border-white/[0.08]">
                    {items.map((p) => (
                      <li key={p.slug}>
                        <Link to="/product/$slug" params={{ slug: p.slug }} className="cl-ref">
                          <span className="sr-ref">{p.ref}</span>
                          <span className="cl-ref-name">{p.name}</span>
                          <span className="cl-ref-finish">
                            <span
                              aria-hidden="true"
                              style={{ background: FINISH_SWATCH[p.finish] ?? "#555" }}
                            />
                            {p.finish}
                          </span>
                          <ChevronRight size={14} aria-hidden="true" className="cl-ref-arrow" />
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/collection/$slug"
                    params={{ slug: c.slug }}
                    className="sr-btn pv-shine mt-8"
                  >
                    Explore {c.name}
                    <ChevronRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}
    </div>
  );
}
