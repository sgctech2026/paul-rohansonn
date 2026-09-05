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
    <article className="group">
      <div className="relative">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          aria-label={product.name}
          className="block"
        >
          <WireImage
            ratio="4:5"
            label={product.images[0]!}
            src={src ?? TEMP.portrait1}
            className="transition-colors duration-200 group-hover:border-electric-purple"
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
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-[2px] border border-gunmetal bg-obsidian/60"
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
            className="absolute inset-x-0 bottom-0 h-14 border-t border-gunmetal bg-obsidian/92 text-[14px] text-pure-white opacity-100 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
          >
            Add to cart
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="absolute inset-x-0 bottom-0 h-14 cursor-not-allowed border-t border-gunmetal bg-obsidian/92 text-[14px] text-ash opacity-100 md:opacity-0 md:group-hover:opacity-100"
          >
            Out of stock
          </button>
        )}
      </div>

      <Link to="/product/$slug" params={{ slug: product.slug }} className="mt-4 block">
        <h2 className="text-body-l text-pure-white">{product.name}</h2>
        <p className="text-caption text-ash">{product.ref}</p>
        <p className="text-body mt-2 text-platinum">{formatPHP(product.price)}</p>
      </Link>
    </article>
  );
}
