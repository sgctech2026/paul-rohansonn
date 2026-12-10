import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { CSSProperties } from "react";
import { HOME } from "@/content/home";
import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { formatPHP } from "@/context/cart";
import { useReveal } from "@/hooks/use-reveal";
import { Pill, WatchMotion } from "@/components/showroom";
import { tintFor, tintVars } from "@/data/tints";

/**
 * Featured timepiece — the product named by HOME.featured.sku.
 *
 * Copy on the left (name, one-line description, a compact labelled spec
 * sheet, price, CTA); the real product photograph on the right in a
 * rounded frame that tilts with the cursor and catches a sheen.
 *
 * The specs are a quiet label/value sheet rather than an icon grid on
 * purpose: the craftsmanship section directly below presents the same
 * facts with icons on the watch itself, and two icon grids back to back
 * read as the same block twice.
 */

/**
 * The product photographs are square brand posters with the logo printed at
 * the top and the model name across the bottom. A crop window picks out the
 * watch and leaves that lettering outside the frame.
 *   x, y — top-left corner of the window, as a fraction of the poster
 *   w    — window width, as a fraction of the poster (its height follows
 *          from the frame's aspect ratio)
 */
type Crop = { x: number; y: number; w: number };

const FRAME_ASPECT = 4 / 3;

/** Per-model windows. A model featured later needs its own entry checked by eye. */
const CROPS: Record<string, Crop> = {
  "oda-aethereum": { x: 0.14, y: 0.18, w: 0.72 },
};

/** Suits the posters that carry the name along the bottom edge. */
const DEFAULT_CROP: Crop = { x: 0.12, y: 0.17, w: 0.74 };

/** Size and offset a square poster so that `crop` exactly fills the frame. */
function cropStyle({ x, y, w }: Crop): CSSProperties {
  const scale = 1 / w;
  return {
    width: `${(scale * 100).toFixed(2)}%`,
    left: `${(-x * scale * 100).toFixed(2)}%`,
    // `top` is a percentage of the frame's height, which is width / aspect.
    top: `${(-y * scale * FRAME_ASPECT * 100).toFixed(2)}%`,
  };
}

export function FeaturedWatch() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const product = (PRODUCTS.find((p) => p.slug === HOME.featured.sku) ?? PRODUCTS[0])!;
  const tint = tintFor(product.collectionSlug);
  const collection = COLLECTIONS.find((c) => c.slug === product.collectionSlug);
  const crop = CROPS[product.slug] ?? DEFAULT_CROP;

  const specs = [
    { label: "Movement", value: product.movement },
    { label: "Water resistance", value: product.waterResistance },
    { label: "Crystal", value: product.crystal },
    { label: "Strap", value: product.strap },
  ];

  return (
    <section
      id="featured-watch"
      aria-labelledby="featured-h"
      className="relative overflow-hidden bg-obsidian py-16 lg:py-24"
      style={tintVars(tint)}
    >
      <div aria-hidden="true" className="fw-glow" />
      <div className="pr-shell relative">
        <div
          ref={ref}
          data-shown={shown}
          className="pr-in grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="order-2 lg:order-1 lg:col-span-5">
            <p className="fw-eyebrow">{HOME.featured.eyebrow}</p>
            <h2
              id="featured-h"
              style={{ fontWeight: 800 }}
              className="mt-4 font-display text-[36px] uppercase !leading-[0.98] text-pure-white md:text-[46px] lg:text-[54px]"
            >
              {product.name}
            </h2>
            <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.65] text-silver">
              {product.description}
            </p>

            <dl className="fw-specs mt-8">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-7 font-display text-[20px] font-600 text-pure-white">
              {formatPHP(product.price)}
            </p>
            <Link
              to="/product/$slug"
              params={{ slug: product.slug }}
              className="sr-btn mt-5 w-full sm:w-auto"
            >
              {HOME.featured.cta}
              <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <WatchMotion float={false} tilt={6}>
              {/* Mouse convenience only — the CTA is the real, focusable link. */}
              <Link
                to="/product/$slug"
                params={{ slug: product.slug }}
                tabIndex={-1}
                aria-hidden="true"
                className="fw-frame"
              >
                {product.photo && (
                  <img
                    src={product.photo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={cropStyle(crop)}
                  />
                )}
                <Pill tone="accent" className="absolute left-5 top-5 z-10">
                  {collection?.fullName ?? product.collection}
                </Pill>
                <span className="fw-ref">{product.ref}</span>
              </Link>
            </WatchMotion>
          </div>
        </div>
      </div>
    </section>
  );
}
