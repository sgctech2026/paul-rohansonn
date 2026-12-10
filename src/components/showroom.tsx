import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";
import { TBC } from "@/data/products";
import { FINISH_SWATCH, tintFor, tintVars, type Tint } from "@/data/tints";
import { formatPHP, useCart } from "@/context/cart";
import { posterCrop } from "@/data/poster-crops";
import { QuickView } from "@/components/QuickView";

/**
 * Showroom primitives — rounded cards, pills, tick pager and the ambient
 * colour wash. Styles live in styles.css under "Showroom layer".
 */

/** Full-bleed blurred colour wash. Place inside a `relative` parent. */
export function Ambient({ tint, className }: { tint: Tint; className?: string }) {
  return <div aria-hidden="true" className={cn("sr-ambient", className)} style={tintVars(tint)} />;
}

/** Small rounded label, e.g. "Limited edition" or "In stock". */
export function Pill({
  children,
  tone = "muted",
  className,
}: {
  children: ReactNode;
  tone?: "muted" | "accent";
  className?: string;
}) {
  return (
    <span className={cn("sr-pill", tone === "accent" && "sr-pill-accent", className)}>
      {children}
    </span>
  );
}

/**
 * Tick-mark pager: a row of fine ticks with the current index number
 * highlighted between them ("· · 01 · · 02 · ·").
 */
export function TickPager({
  count,
  index,
  onSelect,
  label = "Slide",
  className,
}: {
  count: number;
  index: number;
  onSelect?: (i: number) => void;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("sr-ticks", className)} role="group" aria-label={`${label} navigation`}>
      {Array.from({ length: count }).map((_, i) => {
        const active = i === index;
        const n = String(i + 1).padStart(2, "0");
        return (
          <button
            key={i}
            type="button"
            aria-label={`${label} ${i + 1}`}
            aria-current={active ? "true" : undefined}
            data-active={active ? "true" : undefined}
            onClick={() => onSelect?.(i)}
            disabled={!onSelect}
            className="sr-tick-group"
          >
            <span aria-hidden="true" className="sr-tick" />
            <span aria-hidden="true" className="sr-tick" />
            <span className="sr-tick-num">{n}</span>
            <span aria-hidden="true" className="sr-tick" />
            <span aria-hidden="true" className="sr-tick" />
          </button>
        );
      })}
    </div>
  );
}

/** Rounded showroom product card: pill, photo, reference, name, price and finish. */
export function ShowroomCard({
  product,
  className,
  eager = false,
  quickAdd = false,
}: {
  product: Product;
  className?: string | undefined;
  eager?: boolean;
  /** Show an "Add to cart" button on the photo (adds the default strap). */
  quickAdd?: boolean;
}) {
  const tint = tintFor(product.collectionSlug);
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  // a photo that cannot load (e.g. the external image server is down) shows a
  // tidy placeholder instead of an empty box; checked on mount too, because it
  // may already have failed before the page finished loading
  const [photoFailed, setPhotoFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) setPhotoFailed(true);
  }, []);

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

  return (
    <div
      className={cn("sr-card group flex flex-col", quickAdd && "sr-card-qa", className)}
      style={tintVars(tint)}
    >
      <Link to="/product/$slug" params={{ slug: product.slug }} className="sr-card-link">
        <div className="relative aspect-square w-full overflow-hidden">
          {product.photo && !photoFailed ? (
            <img
              ref={imgRef}
              onError={() => setPhotoFailed(true)}
              src={product.photo}
              alt={product.name}
              width={1000}
              height={1000}
              loading={eager ? "eager" : "lazy"}
              className="sr-card-img"
              /* cropped to the watch, clear of the logo and name printed on the poster */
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
          <span aria-hidden="true" className="sr-card-sheen" />
          <div aria-hidden="true" className="sr-card-fade" />
          <Pill
            className="absolute left-3 top-3 md:left-4 md:top-4"
            tone={product.limited ? "accent" : "muted"}
          >
            {product.limited ? "Limited edition" : product.collection}
          </Pill>
        </div>
        <div className="sr-card-body">
          <p className="sr-ref">{product.ref}</p>
          <p className="sr-name mt-1">{product.name}</p>
          {/* only shown in the Shop's phone rows */}
          <p className="sr-card-desc">{product.description}</p>
          <div className="sr-card-meta">
            <span className="sr-card-price">{formatPHP(product.price)}</span>
            <span className="sr-card-finish">
              <span
                aria-hidden="true"
                className="sr-card-dot"
                style={{ background: FINISH_SWATCH[product.finish] ?? "#777" }}
              />
              {product.finish}
            </span>
            <ArrowRight aria-hidden="true" size={22} strokeWidth={1.25} className="sr-card-go" />
          </div>
        </div>
      </Link>
      {/* pop-up card with the details, without leaving the grid */}
      <QuickView product={product} />
      {quickAdd && (
        <button
          type="button"
          onClick={onAdd}
          className="sr-card-add"
          data-added={added ? "true" : undefined}
          aria-label={added ? `${product.name} added to cart` : `Add ${product.name} to cart`}
        >
          {added ? (
            <Check size={14} aria-hidden="true" />
          ) : (
            <ShoppingBag size={14} aria-hidden="true" />
          )}
          <span className="sr-card-add-text">{added ? "Added" : "Add to cart"}</span>
        </button>
      )}
    </div>
  );
}

/**
 * Watch motion: a slow idle float, a pointer-driven 3D tilt and a light
 * sheen that sweeps across the case. Pass `maskSrc` (the same transparent
 * cutout) so the sheen only lights the watch, not its empty background;
 * without it the sheen covers the whole rounded frame.
 * All motion is disabled under prefers-reduced-motion (see styles.css).
 */
export function WatchMotion({
  children,
  className,
  float = true,
  maskSrc,
  tilt = 10,
}: {
  children: ReactNode;
  className?: string;
  float?: boolean;
  maskSrc?: string | undefined;
  /** Max tilt in degrees. */
  tilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--wm-ry", `${(x * tilt).toFixed(2)}deg`);
    el.style.setProperty("--wm-rx", `${(-y * tilt).toFixed(2)}deg`);
    el.style.setProperty("--wm-gx", `${((x + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--wm-ry", "0deg");
    el.style.setProperty("--wm-rx", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("sr-wm", className)}
    >
      <div className={cn("sr-wm-tilt", float && "sr-wm-float")}>
        {children}
        <span
          aria-hidden="true"
          className={cn("sr-wm-sheen", !maskSrc && "sr-wm-sheen-frame")}
          style={
            maskSrc
              ? {
                  WebkitMaskImage: `url("${maskSrc}")`,
                  maskImage: `url("${maskSrc}")`,
                }
              : undefined
          }
        />
      </div>
    </div>
  );
}
