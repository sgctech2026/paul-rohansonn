import type { CSSProperties } from "react";
import { SITE_THEME } from "./theme";

/**
 * Showroom ambience: each collection owns one tint. The tint drives the
 * blurred background wash, the CTA pill and the active chip/tick colour,
 * so moving between collections visibly shifts the mood of the page.
 */
export type Tint = {
  /** Solid accent (CTA pill, active tick, active chip ring). */
  accent: string;
  /** Large blurred wash behind the product. */
  glow: string;
  /** Secondary wash, bottom-right. */
  glow2: string;
};

/** The previous purple design: each collection owns a strong accent. */
const VIOLET_TINTS: Record<string, Tint> = {
  oda: { accent: "#8a4fc4", glow: "rgba(122,63,176,0.55)", glow2: "rgba(60,30,90,0.45)" },
  cresc: { accent: "#b98157", glow: "rgba(176,112,64,0.50)", glow2: "rgba(90,55,30,0.45)" },
  echelon: { accent: "#3d7fc4", glow: "rgba(40,100,170,0.55)", glow2: "rgba(20,50,90,0.50)" },
};

/**
 * Black, ivory and champagne: one champagne accent for every collection, and
 * only a soft wash of the collection's own colour behind its watches.
 */
const CHAMPAGNE = "#cbb68b";
const MONO_TINTS: Record<string, Tint> = {
  oda: { accent: CHAMPAGNE, glow: "rgba(122,63,176,0.16)", glow2: "rgba(60,30,90,0.12)" },
  cresc: { accent: CHAMPAGNE, glow: "rgba(176,112,64,0.18)", glow2: "rgba(90,55,30,0.12)" },
  echelon: { accent: CHAMPAGNE, glow: "rgba(40,100,170,0.18)", glow2: "rgba(20,50,90,0.12)" },
};

export const TINTS: Record<string, Tint> = SITE_THEME === "mono" ? MONO_TINTS : VIOLET_TINTS;

export const DEFAULT_TINT: Tint = TINTS["oda"]!;

export const tintFor = (collectionSlug: string | undefined): Tint =>
  (collectionSlug && TINTS[collectionSlug]) || DEFAULT_TINT;

/** CSS custom properties for a tint — spread into a `style` prop. */
export const tintVars = (t: Tint) =>
  ({
    "--sr-accent": t.accent,
    "--sr-glow": t.glow,
    "--sr-glow2": t.glow2,
  }) as CSSProperties;

/** Swatch colour for each case finish (shop filters, product model picker). */
export const FINISH_SWATCH: Record<string, string> = {
  Silver: "#c9c9cc",
  Black: "#1a1a1a",
  Gold: "#c8a15a",
  Blue: "#2f5fa0",
};
