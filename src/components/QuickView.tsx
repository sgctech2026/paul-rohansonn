import { useState } from "react";
import { Link } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowUpRight, Check, Eye, ShoppingBag, X } from "lucide-react";
import type { Product } from "@/data/products";
import { TBC } from "@/data/products";
import { FINISH_SWATCH } from "@/data/tints";
import { formatPHP, useCart } from "@/context/cart";
import { posterCrop } from "@/data/poster-crops";

/**
 * Quick view: a pop-up card over the page with the watch's photo, its key
 * details from the catalogue, Add to cart and a link to the full page — so a
 * visitor can compare watches without leaving the grid.
 *
 * Built on Radix Dialog: focus is trapped while open, Escape and the backdrop
 * close it, and focus returns to the button that opened it.
 */
export function QuickView({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    // same line the product page adds with its default options
    addItem({
      id: `${product.slug}-${product.strap}-${TBC}`,
      name: product.name,
      ref: product.ref,
      variant: product.strap,
      price: product.price,
      qty: 1,
      image: product.images[0]!,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  // only details the catalogue actually holds (nothing marked "to be confirmed")
  const specs = [
    ["Movement", product.movement],
    ["Crystal", product.crystal],
    ["Water resistance", product.waterResistance],
    ["Strap", product.strap],
  ].filter(([, v]) => v && v !== TBC);

  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <button type="button" className="qv-trigger" aria-label={`Quick view: ${product.name}`}>
          <Eye size={15} aria-hidden="true" />
          <span className="qv-trigger-text">Quick view</span>
        </button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="qv-overlay" />
        <DialogPrimitive.Content
          className="qv-card"
          // open with focus on the card itself (no ring jumping onto a button);
          // Tab still moves through it and Escape closes it
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
          aria-describedby={`qv-desc-${product.slug}`}
        >
          <div className="qv-photo">
            {product.photo ? (
              <img
                src={product.photo}
                alt={product.name}
                style={posterCrop(product.slug, "hero")}
              />
            ) : (
              <div className="sr-card-ph">
                <span aria-hidden="true" className="sr-card-ph-mark">
                  PR
                </span>
                <span className="sr-card-ph-text">Photo coming soon</span>
              </div>
            )}
          </div>

          <div className="qv-body">
            <p className="qv-eyebrow">
              <span>{product.collection}</span>
              <span aria-hidden="true">·</span>
              <span>{product.ref}</span>
            </p>
            <DialogPrimitive.Title className="qv-title">{product.name}</DialogPrimitive.Title>
            <DialogPrimitive.Description id={`qv-desc-${product.slug}`} className="qv-desc">
              {product.description}
            </DialogPrimitive.Description>

            <div className="qv-meta">
              <span className="qv-price">{formatPHP(product.price)}</span>
              <span className="qv-finish">
                <span
                  aria-hidden="true"
                  className="sr-card-dot"
                  style={{ background: FINISH_SWATCH[product.finish] ?? "#777" }}
                />
                {product.finish}
              </span>
            </div>

            <dl className="qv-specs">
              {specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            <div className="qv-actions">
              <button
                type="button"
                onClick={onAdd}
                className="sr-btn"
                data-added={added ? "true" : undefined}
                aria-live="polite"
              >
                {added ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <ShoppingBag size={14} aria-hidden="true" />
                )}
                {added ? "Added to cart" : "Add to cart"}
              </button>
              <DialogPrimitive.Close asChild>
                <Link
                  to="/product/$slug"
                  params={{ slug: product.slug }}
                  className="sr-btn sr-btn-ghost"
                >
                  Full details <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </DialogPrimitive.Close>
            </div>
          </div>

          <DialogPrimitive.Close className="qv-close" aria-label="Close quick view">
            <X size={16} aria-hidden="true" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
