import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { COLLECTIONS, PRODUCTS, type Product } from "@/data/products";
import { COLLECTIONS_CONTENT } from "@/content/collections";
import { SHOP } from "@/content/shop";

/**
 * Shop hero, after the reference banner: a full-width photograph with the text
 * over its darker left side — a small eyebrow, a large thin capitalised line
 * (the collection's own tagline) and two square buttons — and line indicators
 * along the bottom. One slide per collection; it advances on its own, pausing
 * on hover and focus, and not at all under reduced motion.
 */

const SLIDE_SLUGS = ["oda-aethereum", "cresc-liszt", "echelon-dusk"];
const SLIDES = SLIDE_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(
  (p): p is Product => Boolean(p?.photo),
);
const INTERVAL = 7000;
const SWIPE_MIN = 50;

export function ShopHero({ gridId }: { gridId: string }) {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const total = SLIDES.length;
  const go = (i: number) => setIndex(((i % total) + total) % total);

  useEffect(() => {
    if (total < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current && document.visibilityState === "visible")
        setIndex((i) => (i + 1) % total);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [total]);

  const onPointerUp = (e: PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.2) {
      go(index + (dx < 0 ? 1 : -1));
    }
  };

  return (
    <section
      aria-labelledby="shop-h"
      aria-roledescription="carousel"
      className="shb"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      {/* the page's heading for screen readers and search; the banner carries the visuals */}
      <h1 id="shop-h" className="sr-only">
        {SHOP.intro.heading}
      </h1>
      <div className="pr-shell">
        <div
          className="shb-frame touch-pan-y"
          onPointerDown={(e) => (start.current = { x: e.clientX, y: e.clientY })}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (start.current = null)}
        >
          {SLIDES.map((p, i) => {
            const collection = COLLECTIONS.find((c) => c.slug === p.collectionSlug);
            const tagline =
              COLLECTIONS_CONTENT.index.tiles[p.collectionSlug]?.description ?? p.description;
            const active = i === index;
            return (
              <div
                key={p.slug}
                className="shb-slide"
                data-active={active ? "true" : undefined}
                aria-hidden={!active}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}: ${p.name}`}
              >
                <img
                  src={p.photo}
                  alt=""
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  className="shb-img"
                />
                <div aria-hidden="true" className="shb-shade" />
                <div className="shb-copy">
                  <p className="shb-eyebrow">{collection?.fullName ?? p.collection}</p>
                  <p className="shb-title">{tagline.replace(/\.$/, "")}</p>
                  <div className="shb-actions">
                    <Link
                      to="/product/$slug"
                      params={{ slug: p.slug }}
                      className="shb-btn"
                      tabIndex={active ? 0 : -1}
                    >
                      Shop the watch
                    </Link>
                    <Link
                      to="/shop"
                      search={{ collection: p.collectionSlug }}
                      hash={gridId}
                      className="shb-btn"
                      tabIndex={active ? 0 : -1}
                    >
                      Shop collection
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          {/* line indicators */}
          <div className="shb-lines" role="group" aria-label="Choose a slide">
            {SLIDES.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={p.name}
                aria-current={i === index ? "true" : undefined}
                data-active={i === index ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
