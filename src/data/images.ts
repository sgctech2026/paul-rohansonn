// Real photography. CDN URLs are copied verbatim from the supplied set.
// Seven watches use newer studio photos kept in public/images/products.
export const IMG = {
  logo: "https://paulrohanson.b-cdn.net/Home/logo.webp",

  odaHero: "https://paulrohanson.b-cdn.net/Home/oda%20hero.webp",
  odaTile: "/images/collection-oda.webp",
  odaAethereum: "/images/products/oda-aethereum.webp",
  odaObsidian: "/images/products/oda-obsidian.webp",
  odaAuryn: "/images/products/oda-auryn.webp",

  echelonHero: "https://paulrohanson.b-cdn.net/Home/echelon%20hero.webp",
  echelonTile: "/images/collection-echelon.webp",
  echelonDusk: "/images/products/echelon-dusk.webp",
  echelonMidnight: "/images/products/echelon-midnight.webp",
  echelonAmber: "/images/products/echelon-amber.webp",

  crescHero: "https://paulrohanson.b-cdn.net/Home/cresc%20hero.webp",
  crescTile: "/images/collection-cresc.webp",
  crescHyde: "/images/products/cresc-hyde.webp",
  crescLiszt: "/images/products/cresc-liszt.webp",
  crescRoss: "/images/products/cresc-ross.webp",
} as const;

/** One real photograph per SKU, keyed by slug. */
export const PRODUCT_PHOTO: Record<string, string> = {
  "oda-aethereum": IMG.odaAethereum,
  "oda-obsidian": IMG.odaObsidian,
  "oda-auryn": IMG.odaAuryn,
  "echelon-dusk": IMG.echelonDusk,
  "echelon-midnight": IMG.echelonMidnight,
  "echelon-amber": IMG.echelonAmber,
  "cresc-hyde": IMG.crescHyde,
  "cresc-liszt": IMG.crescLiszt,
  "cresc-ross": IMG.crescRoss,
};

export const COLLECTION_TILE: Record<string, string> = {
  oda: IMG.odaTile,
  echelon: IMG.echelonTile,
  cresc: IMG.crescTile,
};

export const COLLECTION_HERO: Record<string, string> = {
  oda: IMG.odaHero,
  echelon: IMG.echelonHero,
  cresc: IMG.crescHero,
};

export const photoFor = (slug: string) => PRODUCT_PHOTO[slug];

/**
 * Watches whose photo is a clean studio shot (nothing printed on it). The
 * older CDN photos are posters with the logo and name printed on them, so
 * they are shown cropped tight; these are framed more loosely.
 */
export const CLEAN_PHOTOS = new Set([
  "oda-aethereum",
  "oda-obsidian",
  "oda-auryn",
  "echelon-dusk",
  "echelon-midnight",
  "echelon-amber",
  "cresc-hyde",
  "cresc-liszt",
  "cresc-ross",
]);

/**
 * Exploded-view artwork (labels are part of the image), keyed by product slug.
 * The product page shows an "Anatomy" section only for watches listed here.
 */
export type ExplodedPart = {
  name: string;
  /** Rows of the image this part occupies, in image pixels. */
  top: number;
  bottom: number;
  /** Where the label (dot, line and text) begins, in image pixels from the left. */
  labelX: number;
  /** Rows of the label, when they differ from the part's rows. */
  labelTop?: number;
  labelBottom?: number;
};

export type ExplodedView = { src: string; width: number; height: number; parts: ExplodedPart[] };

export const PRODUCT_EXPLODED: Record<string, ExplodedView> = {
  "oda-aethereum": {
    src: "/images/oda-aethereum-exploded.webp",
    width: 1017,
    height: 970,
    // measured by eye on the artwork; bands meet so the full image reassembles exactly
    parts: [
      { name: "Bezel", top: 0, bottom: 182, labelX: 618 },
      { name: "Sapphire crystal", top: 182, bottom: 290, labelX: 608 },
      { name: "Dial", top: 290, bottom: 463, labelX: 604 },
      { name: "Movement", top: 463, bottom: 602, labelX: 689 },
      { name: "Case", top: 602, bottom: 836, labelX: 646 },
      { name: "Strap", top: 836, bottom: 970, labelX: 508 },
    ],
  },
  "oda-auryn": {
    src: "/images/oda-auryn-exploded.webp",
    width: 1254,
    height: 1254,
    parts: [
      { name: "Bezel", top: 0, bottom: 205, labelX: 742 },
      { name: "Sapphire crystal", top: 205, bottom: 340, labelX: 738 },
      { name: "Dial", top: 340, bottom: 568, labelX: 735 },
      { name: "Movement", top: 568, bottom: 738, labelX: 860 },
      { name: "Case", top: 738, bottom: 1040, labelX: 802 },
      { name: "Strap", top: 1040, bottom: 1254, labelX: 638 },
    ],
  },
  "oda-obsidian": {
    src: "/images/oda-obsidian-exploded.webp",
    width: 1013,
    height: 988,
    parts: [
      { name: "Bezel", top: 0, bottom: 166, labelX: 589 },
      { name: "Sapphire crystal", top: 166, bottom: 282, labelX: 589 },
      { name: "Dial", top: 282, bottom: 466, labelX: 587 },
      // the movement's label runs a little lower than the top of the case
      { name: "Movement", top: 466, bottom: 596, labelX: 691, labelBottom: 620 },
      { name: "Case", top: 596, bottom: 835, labelX: 646, labelTop: 620 },
      { name: "Strap", top: 835, bottom: 988, labelX: 490 },
    ],
  },
  "cresc-hyde": {
    src: "/images/cresc-hyde-exploded.webp",
    width: 1254,
    height: 1254,
    parts: [
      { name: "Bezel", top: 0, bottom: 180, labelX: 725 },
      { name: "Sapphire crystal", top: 180, bottom: 325, labelX: 742 },
      { name: "Dial", top: 325, bottom: 556, labelX: 730 },
      { name: "Movement", top: 556, bottom: 712, labelX: 876 },
      { name: "Case", top: 712, bottom: 1005, labelX: 778 },
      { name: "Strap", top: 1005, bottom: 1254, labelX: 629 },
    ],
  },
  "echelon-dusk": {
    src: "/images/echelon-dusk-exploded.webp",
    width: 1254,
    height: 1254,
    parts: [
      { name: "Bezel", top: 0, bottom: 180, labelX: 735 },
      { name: "Sapphire crystal", top: 180, bottom: 326, labelX: 735 },
      { name: "Dial", top: 326, bottom: 540, labelX: 730 },
      { name: "Movement", top: 540, bottom: 705, labelX: 889, labelBottom: 715 },
      { name: "Case", top: 705, bottom: 1005, labelX: 784, labelTop: 715 },
      { name: "Strap", top: 1005, bottom: 1254, labelX: 624 },
    ],
  },
  "echelon-midnight": {
    src: "/images/echelon-midnight-exploded.webp",
    width: 1215,
    height: 1295,
    parts: [
      { name: "Bezel", top: 0, bottom: 200, labelX: 715 },
      { name: "Sapphire crystal", top: 200, bottom: 340, labelX: 710 },
      { name: "Dial", top: 340, bottom: 545, labelX: 708 },
      { name: "Movement", top: 545, bottom: 700, labelX: 845 },
      { name: "Case", top: 700, bottom: 1010, labelX: 772 },
      { name: "Strap", top: 1010, bottom: 1295, labelX: 615 },
    ],
  },
  "cresc-liszt": {
    src: "/images/cresc-liszt-exploded.webp",
    width: 1215,
    height: 1295,
    parts: [
      { name: "Bezel", top: 0, bottom: 185, labelX: 695 },
      { name: "Sapphire crystal", top: 185, bottom: 315, labelX: 695 },
      { name: "Dial", top: 315, bottom: 525, labelX: 695 },
      { name: "Movement", top: 525, bottom: 675, labelX: 842 },
      { name: "Case", top: 675, bottom: 925, labelX: 755 },
      { name: "Strap", top: 925, bottom: 1295, labelX: 595 },
    ],
  },
  "cresc-ross": {
    src: "/images/cresc-ross-exploded.webp",
    width: 1215,
    height: 1295,
    parts: [
      { name: "Bezel", top: 0, bottom: 195, labelX: 712 },
      { name: "Sapphire crystal", top: 195, bottom: 320, labelX: 710 },
      { name: "Dial", top: 320, bottom: 540, labelX: 713 },
      { name: "Movement", top: 540, bottom: 688, labelX: 839 },
      { name: "Case", top: 688, bottom: 960, labelX: 772 },
      { name: "Strap", top: 960, bottom: 1295, labelX: 615 },
    ],
  },
  "echelon-amber": {
    src: "/images/echelon-amber-exploded.webp",
    width: 1215,
    height: 1295,
    parts: [
      { name: "Bezel", top: 0, bottom: 195, labelX: 698 },
      { name: "Sapphire crystal", top: 195, bottom: 335, labelX: 694 },
      { name: "Dial", top: 335, bottom: 565, labelX: 706 },
      { name: "Movement", top: 565, bottom: 690, labelX: 840 },
      { name: "Case", top: 690, bottom: 960, labelX: 760 },
      { name: "Strap", top: 960, bottom: 1295, labelX: 610 },
    ],
  },
};
