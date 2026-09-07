import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/ProductCard";
import { WireImage, WireLabel, WireSection } from "@/components/wire";
import { formatPHP } from "@/context/cart";
import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { COLLECTIONS_CONTENT } from "@/content/collections";
import { CollectionTile } from "./collection.index";
import { TEMP, portraitAt } from "@/data/temp-images";
import { COLLECTION_HERO, COLLECTION_SIDE } from "@/data/images";

export const Route = createFileRoute("/collection/$slug")({
  head: () => ({
    meta: [
      { title: "Collection — Paul Rohanson" },
      { name: "description", content: "A single Paul Rohanson watch collection." },
      { property: "og:title", content: "Collection — Paul Rohanson" },
      { property: "og:description", content: "A single Paul Rohanson watch collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const DETAIL = COLLECTIONS_CONTENT.detail;

function Page() {
  const { slug } = Route.useParams();
  const collection = COLLECTIONS.find((c) => c.slug === slug);

  if (!collection) {
    return (
      <div className="pr-shell flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="text-h2 pr-heading">{DETAIL.notFound.heading}</h1>
        <p className="text-body-l mt-6 max-w-[52ch] text-silver">{DETAIL.notFound.body}</p>
        <Link to="/collection" className="pr-btn pr-btn-primary mt-8">
          {DETAIL.notFound.button}
        </Link>
      </div>
    );
  }

  const copy = DETAIL.bySlug[collection.slug]!;
  const items = PRODUCTS.filter((p) => p.collectionSlug === collection.slug);
  const featured = items[0]!;
  const others = COLLECTIONS.filter((c) => c.slug !== collection.slug);

  return (
    <>
      <section
        aria-label="01 Collection hero"
        className="relative"
        style={collection.slug === "echelon" ? { backgroundColor: "var(--color-sapphire)" } : undefined}
      >
        <div className="pr-shell">
          <WireLabel className="pt-8">01 Collection hero</WireLabel>
        </div>
        <div className="relative mt-6 h-[70vh] w-full overflow-hidden">
          <WireImage
            ratio="21:9"
            fill
            label={copy.heroImageLabel}
            src={COLLECTION_HERO[collection.slug] ?? TEMP.heroBg}
            className="h-full"
            eager
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent"
          />
          <div className="absolute bottom-10 left-10 right-10 max-w-[720px]">
            <nav aria-label="Breadcrumb" className="text-caption text-silver">
              <Link to="/" className="hover:text-platinum">
                Home
              </Link>
              <span className="px-2 text-ash">/</span>
              <Link to="/collection" className="hover:text-platinum">
                Collection
              </Link>
              <span className="px-2 text-ash">/</span>
              <span className="text-ash">{collection.name}</span>
            </nav>
            <h1 className="mt-4 text-display-xl pr-heading">{collection.name}</h1>
            <p className="text-body-l mt-6 text-silver">{copy.heroBody}</p>
          </div>
        </div>
      </section>

      <WireSection id="collection-featured" label="02 Featured watch" className="pr-surface-wash">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-caption text-ash">{DETAIL.featured.label}</p>
            <h2 className="mt-4 text-display-l pr-heading">{featured.name}</h2>
            <p className="text-body-l mt-8 text-silver">{DETAIL.featured.body}</p>
            <p className="mt-8 text-body-l text-platinum">{formatPHP(featured.price)}</p>
            <Link
              to="/product/$slug"
              params={{ slug: featured.slug }}
              className="mt-6 inline-block border-b border-rose-gold pb-1 text-body text-platinum"
            >
              {DETAIL.featured.cta}
            </Link>
          </div>
          <div className="lg:col-span-7">
            <WireImage
              ratio="4:5"
              fill
              label={`${featured.name} — front view`}
              src={featured.photo}
            />
          </div>
        </div>
      </WireSection>

      <WireSection id="collection-grid" label="03 Product grid" className="pr-surface-rich">
        <div className="flex items-baseline justify-between">
          <h2 className="text-h2 pr-heading">{DETAIL.grid.heading}</h2>
          <span className="text-caption text-ash">
            {items.length} {items.length === 1 ? "watch" : "watches"}
          </span>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-3">
          {items.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </WireSection>

      <WireSection id="collection-story" label="04 Collection story">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <WireImage ratio="3:2" label={copy.storyImageLabel} src={COLLECTION_SIDE[collection.slug]} />
          </div>
          <div className="lg:col-span-5 lg:mt-24">
            <h2 className="text-h1 pr-heading">{DETAIL.story.heading}</h2>
            <p className="text-body-l mt-8 text-silver">{copy.storyBody}</p>
          </div>
        </div>
      </WireSection>

      <WireSection id="collection-details" label="05 Design details" className="pr-surface-rich">
        <h2 className="text-h2 pr-heading">{DETAIL.details.heading}</h2>
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {copy.details.map((d, i) => (
            <div key={d.title}>
              <WireImage ratio="1:1" label={d.imageLabel} src={portraitAt(i)} />
              <h3 className="text-h3 mt-6">{d.title}</h3>
              <p className="text-body mt-4 text-silver">{d.body}</p>
            </div>
          ))}
        </div>
      </WireSection>

      <WireSection id="collection-related" label="06 Other collections">
        <h2 className="text-h2 pr-heading">{DETAIL.related.heading}</h2>
        <div className="mt-12 flex gap-8 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {others.map((c, i) => (
            <div key={c.slug} className="w-[280px] shrink-0 lg:w-auto">
              <CollectionTile name={c.name} slug={c.slug} ratio="3:2" index={i} />
            </div>
          ))}
        </div>
      </WireSection>

      <section aria-label="07 CTA" className="pr-surface-wash border-t border-hairline">
        <div className="pr-shell py-24 lg:py-32">
          <div className="flex flex-col items-center text-center">
            <WireLabel className="mb-6">07 CTA</WireLabel>
            <h2 className="text-h2 pr-heading">{DETAIL.cta.heading}</h2>
            <Link to="/shop" className="pr-btn pr-btn-primary mt-10">
              {DETAIL.cta.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
