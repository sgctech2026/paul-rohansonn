import { createFileRoute, Link } from "@tanstack/react-router";
import { WireHeading, WireImage, WireText } from "@/components/wire";
import { COLLECTIONS, PRODUCTS } from "@/data/products";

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
  ratio = "16:9",
}: {
  name: string;
  slug: string;
  ratio?: "16:9" | "3:2";
}) {
  const count = collectionCount(slug);
  return (
    <Link to="/collection/$slug" params={{ slug }} className="group block">
      <WireImage ratio={ratio} label={name} className="transition-colors duration-200 group-hover:border-electric-purple" />
      <h3 className="mt-6 text-h3">{name}</h3>
      <p className="mt-1 text-caption text-ash">
        {count} {count === 1 ? "watch" : "watches"}
      </p>
      <WireText lines={2} className="mt-4" />
    </Link>
  );
}

function Page() {
  return (
    <div className="pr-shell pb-24 pt-24 lg:pb-40">
      <nav aria-label="Breadcrumb" className="text-caption text-silver">
        <Link to="/" className="hover:text-platinum">
          Home
        </Link>
        <span className="px-2 text-ash">/</span>
        <span className="text-ash">Collection</span>
      </nav>

      <div className="mt-8">
        <WireHeading lines={1} width="35%" className="[&>div]:h-9 lg:[&>div]:h-11" />
        <WireText lines={2} className="mt-6" />
      </div>

      <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {COLLECTIONS.map((c) => (
          <CollectionTile key={c.slug} name={c.name} slug={c.slug} />
        ))}
      </div>
    </div>
  );
}
