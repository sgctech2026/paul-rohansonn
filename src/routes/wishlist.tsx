import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/context/cart";
import { useWishlist } from "@/context/wishlist";
import { MISC } from "@/content/misc";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — Paul Rohanson" },
      { name: "description", content: "Timepieces saved to your Paul Rohanson wishlist." },
      { property: "og:title", content: "Wishlist — Paul Rohanson" },
      {
        property: "og:description",
        content: "Timepieces saved to your Paul Rohanson wishlist.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { slugs, remove, count } = useWishlist();
  const { addItem } = useCart();
  const items = PRODUCTS.filter((p) => slugs.includes(p.slug));

  return (
    <div className="pr-shell">
      <div className="pr-container pt-24">
        <p className="text-caption text-silver">Home / Wishlist</p>

        <div className="mt-6 flex flex-wrap items-baseline gap-4">
          <h1 className="text-h1 pr-heading text-pure-white">{MISC.wishlist.heading}</h1>
          <span className="text-caption text-silver">{count} saved</span>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center py-40 text-center">
            <div className="flex h-16 w-16 items-center justify-center border border-gunmetal">
              <Heart size={32} strokeWidth={1.5} aria-hidden="true" className="text-ash" />
            </div>
            <h3 className="text-h3 pr-heading mt-8 text-platinum">{MISC.wishlist.empty.heading}</h3>
            <p className="text-body mt-3 text-silver">{MISC.wishlist.empty.body}</p>
            <Link to="/shop" className="pr-btn pr-btn-primary mt-8">
              {MISC.wishlist.empty.button}
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3">
            {items.map((p, i) => (
              <div key={p.slug}>
                <ProductCard product={p} index={i} />
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      id: p.slug,
                      name: p.name,
                      ref: p.ref,
                      variant: p.strap,
                      price: p.price,
                      qty: 1,
                      image: p.images[0]!,
                    });
                    remove(p.slug);
                  }}
                  className="pr-btn pr-btn-secondary mt-4 w-full"
                >
                  {MISC.wishlist.moveToCart}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
