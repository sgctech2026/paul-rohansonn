import type { CSSProperties } from "react";
import { CLEAN_PHOTOS } from "./images";

/**
 * The brand photographs are square posters with the logo and a name printed
 * on them. Everything here describes a "window" onto a poster that keeps the
 * printed text out of frame: x, y = top-left corner, w (and h) = size, all as
 * fractions of the poster.
 */

/* ── Product posters ─────────────────────────────────────────────── */

type SquareWindow = { x: number; y: number; w: number };

/**
 * Most product posters print the model name along the bottom; Cresc Ross
 * prints it along the top, so its window sits lower.
 * "hero" frames the whole watch, "macro" is a dial close-up.
 */
const PRODUCT_WINDOWS: Record<"hero" | "macro", { base: SquareWindow; nameOnTop: SquareWindow }> = {
  hero: { base: { x: 0.24, y: 0.24, w: 0.52 }, nameOnTop: { x: 0.24, y: 0.36, w: 0.52 } },
  macro: { base: { x: 0.31, y: 0.27, w: 0.38 }, nameOnTop: { x: 0.31, y: 0.4, w: 0.38 } },
};
const NAME_ON_TOP = new Set(["cresc-ross"]);

/** Clean studio shots (CLEAN_PHOTOS): the watch sits mid-frame with room around it. */
const CLEAN_WINDOWS: Record<"hero" | "macro", SquareWindow> = {
  hero: { x: 0.1, y: 0.1, w: 0.8 },
  macro: { x: 0.28, y: 0.24, w: 0.46 },
};

/** Style for an <img> inside a square, overflow-hidden, position-relative box. */
export function posterCrop(slug: string, kind: "hero" | "macro"): CSSProperties {
  const set = PRODUCT_WINDOWS[kind];
  const { x, y, w } = CLEAN_PHOTOS.has(slug)
    ? CLEAN_WINDOWS[kind]
    : NAME_ON_TOP.has(slug)
      ? set.nameOnTop
      : set.base;
  const scale = 100 / w;
  return {
    position: "absolute",
    maxWidth: "none",
    height: "auto",
    width: `${scale.toFixed(2)}%`,
    left: `${(-x * scale).toFixed(2)}%`,
    top: `${(-y * scale).toFixed(2)}%`,
  };
}

/* ── Collection tiles (COLLECTION_TILE in images.ts) ─────────────── */

type Window = { x: number; y: number; w: number; h: number };

/**
 * The three watches of each family, without the printed collection name:
 * ODA and Echelon lie in a row (wide band), Cresc is stacked (portrait).
 */
const COLLECTION_WINDOWS: Record<string, Window> = {
  oda: { x: 0, y: 0.37, w: 1, h: 0.63 },
  echelon: { x: 0, y: 0.3, w: 1, h: 0.45 }, // the three watches, between the logo and the printed name
  cresc: { x: 0.01, y: 0.39, w: 0.99, h: 0.55 }, // the three watches close up, below the printed logo
};
const FALLBACK_WINDOW: Window = { x: 0, y: 0.3, w: 1, h: 0.6 };

/**
 * `frame` goes on a position-relative, overflow-hidden box (it sets the
 * aspect ratio to match the window); `img` goes on the <img> inside it.
 */
export function collectionCrop(slug: string): { frame: CSSProperties; img: CSSProperties } {
  const { x, y, w, h } = COLLECTION_WINDOWS[slug] ?? FALLBACK_WINDOW;
  return {
    frame: { aspectRatio: `${w} / ${h}` },
    img: {
      position: "absolute",
      maxWidth: "none",
      height: "auto",
      width: `${(100 / w).toFixed(2)}%`,
      left: `${((-x / w) * 100).toFixed(2)}%`,
      top: `${((-y / h) * 100).toFixed(2)}%`,
    },
  };
}
