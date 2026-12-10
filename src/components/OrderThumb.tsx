import { PRODUCTS } from "@/data/products";
import { posterCrop } from "@/data/poster-crops";
import type { CartItem } from "@/context/cart";

/**
 * Round photo of the watch on a cart / order line. Cart item ids carry the
 * chosen options (`<slug>-<strap>-<size>`), so the product is matched by
 * reference instead; the poster is cropped clear of its printed name.
 */
export function OrderThumb({ item, size = 64 }: { item: CartItem; size?: number }) {
  const product =
    PRODUCTS.find((p) => p.ref === item.ref) ?? PRODUCTS.find((p) => p.name === item.name);
  return (
    <span className="ot-thumb" style={{ width: size, height: size }} aria-hidden="true">
      {product?.photo ? (
        <img
          src={product.photo}
          alt=""
          width={1000}
          height={1000}
          loading="lazy"
          style={posterCrop(product.slug, "hero")}
        />
      ) : null}
    </span>
  );
}
