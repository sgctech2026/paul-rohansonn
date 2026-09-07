import { createFileRoute, Link } from "@tanstack/react-router";
import { WireImage } from "@/components/wire";
import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { COLLECTIONS_CONTENT } from "@/content/collections";
import { landscapeAt } from "@/data/temp-images";
import { COLLECTION_TILE } from "@/data/images";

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

export function collectionCount(slug: string) {
  return PRODUCTS.filter((p) => p.collectionSlug === slug).length;
}

export function CollectionTile({
  name,
  slug,
  ratio = "4:3",
  index = 0,
}: {
  name: string;
  slug: string;
  ratio?: "4:3" | "16:9" | "3:2";
  index?: number;
}) {
  const count = collectionCount(slug);
  const copy = COLLECTIONS_CONTENT.index.tiles[slug];
  return (
    <Link to="/collection/$slug" params={{ slug }} className="group block">
      <WireImage
        ratio={ratio}
        fill
        label={copy?.imageLabel ?? name}
        src={COLLECTION_TILE[slug] ?? landscapeAt(index)}
        className="transition-colors duration-200 group-hover:border-electric-purple"
      />
      <h3 className="mt-6 text-h3 pr-heading">{name}</h3>
      <p className="mt-1 text-caption text-ash">
        {count} {count === 1 ? "watch" : "watches"}
      </p>
      <p className="text-body mt-4 text-silver">{copy?.description}</p>
    </Link>
  );
}

function Page() {
  return (
    <div className="pb-24 pt-24 lg:pb-40">
      <div className="pr-shell">
      <nav aria-label="Breadcrumb" className="text-caption text-silver">
        <Link to="/" className="hover:text-platinum">
          Home
        </Link>
        <span className="px-2 text-ash">/</span>
        <span className="text-ash">Collection</span>
      </nav>

      <div className="mt-8">
        <h1 className="text-h1 pr-heading">{COLLECTIONS_CONTENT.index.heading}</h1>
        <p className="text-body-l mt-6 max-w-[60ch] text-silver">{COLLECTIONS_CONTENT.index.body}</p>
      </div>

      </div>
      <div className="pr-surface-rich mt-16">
        <div className="pr-shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {COLLECTIONS.map((c, i) => (
              <CollectionTile key={c.slug} name={c.name} slug={c.slug} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
