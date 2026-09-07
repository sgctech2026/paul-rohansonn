import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { WireImage } from "@/components/wire";
import { cn } from "@/lib/utils";
import { formatPHP, useCart } from "@/context/cart";
import { useWishlist } from "@/context/wishlist";
import type { Product } from "@/data/products";
import { TEMP, portraitAt } from "@/data/temp-images";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const src = portraitAt(index);
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const wished = has(product.slug);

  return (
    <article className="group pr-card-press">
      <div className="relative">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          aria-label={product.name}
          className="block"
        >
          <WireImage
            ratio="4:5"
            fill
            label={`${product.name} — front view`}
            src={product.photo ?? src ?? TEMP.portrait1}
            className="pr-card-frame"
          />
        </Link>

        {(product.limited || !product.inStock) && (
          <span className="absolute left-3 top-3 border border-gunmetal bg-obsidian/60 px-2 py-1 text-[11px] leading-none text-silver">
            {!product.inStock ? "Out of stock" : "Limited edition"}
          </span>
        )}

        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          aria-pressed={wished}
          onClick={() => toggle(product.slug)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-[2px] border border-gunmetal bg-obsidian/60 transition-colors duration-200 hover:border-electric-purple focus-visible:border-electric-purple"
        >
          <Heart
            size={16}
            className={cn(wished ? "fill-electric-purple text-electric-purple" : "text-silver")}
          />
        </button>

        {product.inStock ? (
          <button
            type="button"
            onClick={() =>
              addItem({
                id: product.slug,
                name: product.name,
                ref: product.ref,
                variant: product.strap,
                price: product.price,
                qty: 1,
                image: product.images[0]!,
              })
            }
            className="pr-card-bar absolute inset-x-0 bottom-0 h-14 border-t border-gunmetal bg-obsidian/92 text-[14px] text-pure-white"
          >
            Add to cart
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="pr-card-bar absolute inset-x-0 bottom-0 h-14 cursor-not-allowed border-t border-gunmetal bg-obsidian/92 text-[14px] text-ash"
          >
            Out of stock
          </button>
        )}
      </div>

      <Link to="/product/$slug" params={{ slug: product.slug }} className="mt-4 block">
        <h2 className="text-body-l inline-block text-pure-white pr-card-name">{product.name}</h2>
        <p className="text-caption text-ash">{product.ref}</p>
        <p className="text-body mt-2 text-platinum">{formatPHP(product.price)}</p>
      </Link>
    </article>
  );
}

