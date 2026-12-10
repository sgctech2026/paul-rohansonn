import { useState, type CSSProperties, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Facebook, Plus } from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { posterCrop } from "@/data/poster-crops";
import { FOOTER } from "@/content/footer";
import { formatPHP } from "@/context/cart";
import { tintFor, tintVars } from "@/data/tints";

/**
 * About intro, after the reference split layout: a dark panel with the
 * collection's name set huge (a faint index behind it) and the About copy
 * below, beside a white panel holding one signature watch per collection,
 * with arrows, dots, price and a shop link. The huge word follows the slide.
 * Uses only photos kept in the project (nothing from the external CDN).
 */

const SLUGS = ["oda-aethereum", "cresc-hyde", "echelon-dusk"];
const SLIDES = SLUGS.map((s) => PRODUCTS.find((p) => p.slug === s)).filter((p): p is Product =>
  Boolean(p?.photo),
);
const FACEBOOK = FOOTER.social.find((s) => s.label === "Facebook")?.href;
const SWIPE_MIN = 50;

export function AboutSplitHero({
  heading,
  body,
  primary,
  secondary,
}: {
  heading: string;
  body: string;
  primary: { label: string; to: "/shop" };
  secondary: { label: string; to: "/heritage" };
}) {
  const [index, setIndex] = useState(0);
  const [start, setStart] = useState<{ x: number; y: number } | null>(null);
  const total = SLIDES.length;
  const product = SLIDES[index]!;
  const go = (i: number) => setIndex(((i % total) + total) % total);

  const onPointerUp = (e: PointerEvent) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    setStart(null);
    if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(e.clientY - start.y) * 1.2) {
      go(index + (dx < 0 ? 1 : -1));
    }
  };

  // paragraph + buttons: inside the dark panel on larger screens, under the card on phones
  const copy = (
    <>
      <p className="ab-dark-body">{body}</p>
      <div className="ab-dark-actions">
        <Link to={primary.to} className="sr-btn">
          {primary.label} <ChevronRight size={14} aria-hidden="true" />
        </Link>
        <Link to={secondary.to} className="sr-btn sr-btn-ghost">
          {secondary.label}
        </Link>
        {FACEBOOK && (
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="ab-dark-social"
            aria-label="Paul Rohanson on Facebook (opens in a new tab)"
          >
            <Facebook size={14} aria-hidden="true" />
            <span>Fb</span>
          </a>
        )}
      </div>
    </>
  );

  return (
    <section
      aria-labelledby="about-h"
      className="ab-split-wrap"
      style={tintVars(tintFor(product.collectionSlug))}
    >
      <div className="pr-shell">
        <div className="ab-split">
          {/* dark panel */}
          <div className="ab-dark">
            <p className="ab-dark-eyebrow">
              <span aria-hidden="true" className="ab-dark-eyebrow-rule" />
              About Paul Rohanson
            </p>

            <div key={product.slug} className="ab-word" aria-hidden="true">
              <span className="ab-word-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="ab-word-rule" />
              <span
                className="ab-word-text"
                style={{ ["--letters" as string]: product.collection.length } as CSSProperties}
              >
                {product.collection}
              </span>
            </div>

            <div className="ab-dark-foot">
              <h1 id="about-h" className="ab-dark-h1">
                {heading}
              </h1>
              <div className="ab-copy-in-card">{copy}</div>
            </div>

            <span aria-hidden="true" className="ab-dark-mark">
              Rohanson
            </span>
          </div>

          {/* white panel: the watches */}
          <div
            className="ab-light touch-pan-y select-none"
            aria-roledescription="carousel"
            aria-label="One watch from each collection"
            onPointerDown={(e) => setStart({ x: e.clientX, y: e.clientY })}
            onPointerUp={onPointerUp}
            onPointerCancel={() => setStart(null)}
          >
            <div className="ab-light-top">
              <span>
                {product.collection} · {String(index + 1).padStart(2, "0")}/
                {String(total).padStart(2, "0")}
              </span>
              <Link to="/shop" className="ab-light-link">
                All watches
              </Link>
            </div>

            <div className="ab-light-stage">
              <button
                type="button"
                onClick={() => go(index - 1)}
                className="ab-light-arrow"
                aria-label="Previous watch"
              >
                <ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <Link
                key={product.slug}
                to="/product/$slug"
                params={{ slug: product.slug }}
                className="ab-light-photo"
                aria-label={`View ${product.name}`}
              >
                <img
                  src={product.photo}
                  alt={product.name}
                  width={1000}
                  height={1000}
                  loading="eager"
                  draggable={false}
                  style={posterCrop(product.slug, "hero")}
                />
              </Link>
              <button
                type="button"
                onClick={() => go(index + 1)}
                className="ab-light-arrow"
                aria-label="Next watch"
              >
                <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="ab-light-foot">
              <div className="ab-light-dots" role="group" aria-label="Choose a watch">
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
              <div className="ab-light-buy">
                <p className="ab-light-name">{product.name}</p>
                <p className="ab-light-price">{formatPHP(product.price)}</p>
                <Link to="/product/$slug" params={{ slug: product.slug }} className="ab-light-cta">
                  <span aria-hidden="true" className="ab-light-plus">
                    <Plus size={14} strokeWidth={2.5} />
                  </span>
                  Shop now
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* phones: the hero is a landscape card, so the paragraph and buttons sit below it */}
        <div className="ab-copy-below">{copy}</div>
      </div>
    </section>
  );
}
