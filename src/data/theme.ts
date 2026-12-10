/**
 * Site-wide colour scheme.
 *
 *  - "mono":   black, ivory and a small champagne accent. Collections keep a
 *              soft glow of their own colour behind their watches only.
 *  - "violet": the previous design — purple accents, buttons and headings.
 *
 * Change this one value to switch the whole site. Nothing else needs editing:
 * the stylesheet reads it through `data-theme` on <html>, and the collection
 * tints in tints.ts read it directly.
 */
export type SiteTheme = "mono" | "violet";

export const SITE_THEME: SiteTheme = "mono";
