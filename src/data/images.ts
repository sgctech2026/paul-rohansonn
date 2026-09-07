import packagingBoxAsset from "@/assets/presentation-box.png.asset.json";

// Real photography. URLs copied verbatim from the supplied set — the ODA
// aethereum and obsidian filenames contain a double space (%20%20); do not
// normalise them.
export const IMG = {
  logo: "https://paulrohanson.b-cdn.net/Home/logo.webp",

  odaHero: "https://paulrohanson.b-cdn.net/Home/oda%20hero.webp",
  odaTile: "https://paulrohanson.b-cdn.net/Home/ODA.webp",
  odaAethereum: "https://paulrohanson.b-cdn.net/Home/ODA%20%20aethereum.webp",
  odaObsidian: "https://paulrohanson.b-cdn.net/Home/ODA%20%20obsidian.webp",
  odaAuryn: "https://paulrohanson.b-cdn.net/Home/ODA%20auryn.webp",

  echelonHero: "https://paulrohanson.b-cdn.net/Home/echelon%20hero.webp",
  echelonTile: "https://paulrohanson.b-cdn.net/Home/echelon.webp",
  echelonDusk: "https://paulrohanson.b-cdn.net/Home/echelon%20dusk.webp",
  echelonMidnight: "https://paulrohanson.b-cdn.net/Home/echelon%20midnight.webp",
  echelonAmber: "https://paulrohanson.b-cdn.net/Home/echelon%20amber.webp",

  crescHero: "https://paulrohanson.b-cdn.net/Home/cresc%20hero.webp",
  crescTile: "https://paulrohanson.b-cdn.net/Home/cresc.webp",
  crescHyde: "https://paulrohanson.b-cdn.net/Home/cresc%20hyde.webp",
  crescLiszt: "https://paulrohanson.b-cdn.net/Home/cresc%20liszt.webp",
  crescRoss: "https://paulrohanson.b-cdn.net/Home/cresc%20ross.webp",
} as const;

// Studio product photography. Filenames are copied verbatim — several contain
// double spaces, a trailing space, and the misspelling "Obsdian". Do not
// normalise them.
const P = "https://paulrohanson.b-cdn.net/Product/";

export const PRODUCT_IMG = {
  odaAethereumTop: `${P}ODA%20Aethereum%20in%20box(top%20view).webp`,
  odaAethereumSide: `${P}ODA%20Aethereum%20in%20box(side%20view).webp`,
  odaObsidianTop: `${P}ODA%20Obsdian%20in%20box(top%20view).webp`,
  odaObsidianSide: `${P}ODA%20Obsdian%20in%20box(side%20view).webp`,
  odaObsidianMirror: `${P}Mirror%20ODA%20Obsdian.webp`,
  odaAurynTop: `${P}ODA%20Auryn%20in%20box(top%20view).webp`,
  odaAurynSide: `${P}ODA%20Auryn%20in%20box(side%20view).webp`,
  odaAurynMirror: `${P}Mirror%20ODA%20Auryn.webp`,
  odaSide: `${P}ODA%20Side%20view.webp`,

  crescHydeTop: `${P}Cresc%20Hyde%20in%20box(topview).webp`,
  crescHydeTopZoom: `${P}Cresc%20Hyde%20in%20box%20zoom(topview).webp`,
  crescHydeSide: `${P}Cresc%20Hyde%20in%20box(side%20view).webp`,
  crescHydeMirror: `${P}Mirror%20Cresc%20hyde.webp`,
  crescLisztTop: `${P}Cresc%20Liszt%20in%20box(top%20view).webp`,
  crescLisztTopZoom: `${P}Cresc%20Liszt%20in%20box%20zoom(top%20view).webp`,
  crescLisztSide: `${P}Cresc%20Liszt%20in%20box(side%20view).webp`,
  crescLisztSideZoom: `${P}Cresc%20Liszt%20in%20box%20zoom(side%20view).webp`,
  crescLisztMirror: `${P}Mirror%20Cresc%20Liszt.webp`,
  crescSide: `${P}Cresc%20Side%20view.webp`,

  echelonDuskTop: `${P}Echelon%20Dusk%20in%20box%20(top%20view).webp`,
  echelonDuskTopZoom: `${P}Echelon%20Dusk%20in%20box%20zoom%20(top%20view).webp`,
  echelonDuskSide: `${P}Echelon%20Dusk%20in%20box(side%20view).webp`,
  echelonDuskMirror: `${P}Mirror%20Echelon%20dusk%20.webp`,
  echelonRossTop: `${P}Echelon%20Ross%20in%20box%20(top%20view).webp`,
  echelonRossTopZoom: `${P}Echelon%20Ross%20in%20box%20zoom%20(top%20view).webp`,
  echelonRossSide: `${P}Echelon%20Ross%20in%20box%20(side%20view).webp`,
  echelonRossMirror: `${P}Mirror%20Echelon%20Ross.webp`,
  echelonSide: `${P}Echelon%20Side%20view.webp`,
  echelonTrio: `${P}Echelon%20trio.webp`,

  /** Shared presentation box — white studio ground, needs the packaging treatment. */
  packagingBox: `${P}box%20product.webp`,
} as const;

// NAMING NOTE: the Product folder filenames say "Echelon Ross", but the SKU is
// sold as "Echelon Amber" (slug echelon-amber, ref PR-ECH-03). "Ross" is already
// used by a gold Cresc piece, so the display name is Amber everywhere. The
// echelonRoss* paths below are internal filenames, not an error.

export type GallerySlot = { src?: string | undefined; view: string };

/**
 * Four gallery slots per SKU, in order. Slots with no real photograph yet are
 * left undefined so the labelled placeholder frame renders.
 */
const BASE_GALLERY: Record<string, GallerySlot[]> = {
  "oda-aethereum": [
    { src: PRODUCT_IMG.odaAethereumTop, view: "top view" },
    { src: PRODUCT_IMG.odaAethereumSide, view: "side view" },
    { src: IMG.odaAethereum, view: "detail" },
    { view: "caseback" },
  ],
  "oda-obsidian": [
    { src: PRODUCT_IMG.odaObsidianTop, view: "top view" },
    { src: PRODUCT_IMG.odaObsidianSide, view: "side view" },
    { src: PRODUCT_IMG.odaObsidianMirror, view: "reflection" },
    { view: "caseback" },
  ],
  "oda-auryn": [
    { src: PRODUCT_IMG.odaAurynTop, view: "top view" },
    { src: PRODUCT_IMG.odaAurynSide, view: "side view" },
    { src: PRODUCT_IMG.odaAurynMirror, view: "reflection" },
    { view: "caseback" },
  ],
  "cresc-hyde": [
    { src: PRODUCT_IMG.crescHydeTop, view: "top view" },
    { src: PRODUCT_IMG.crescHydeSide, view: "side view" },
    { src: PRODUCT_IMG.crescHydeTopZoom, view: "detail" },
    { src: PRODUCT_IMG.crescHydeMirror, view: "reflection" },
  ],
  "cresc-liszt": [
    { src: PRODUCT_IMG.crescLisztTop, view: "top view" },
    { src: PRODUCT_IMG.crescLisztSide, view: "side view" },
    { src: PRODUCT_IMG.crescLisztTopZoom, view: "detail" },
    { src: PRODUCT_IMG.crescLisztMirror, view: "reflection" },
  ],
  "cresc-ross": [
    { src: IMG.crescRoss, view: "top view" },
    { view: "side view" },
    { view: "detail" },
    { view: "caseback" },
  ],
  "echelon-dusk": [
    { src: PRODUCT_IMG.echelonDuskTop, view: "top view" },
    { src: PRODUCT_IMG.echelonDuskSide, view: "side view" },
    { src: PRODUCT_IMG.echelonDuskTopZoom, view: "detail" },
    { src: PRODUCT_IMG.echelonDuskMirror, view: "reflection" },
  ],
  "echelon-midnight": [
    { src: IMG.echelonMidnight, view: "top view" },
    { view: "side view" },
    { view: "detail" },
    { view: "caseback" },
  ],
  // Echelon Amber — photographed under the internal filename "Echelon Ross".
  "echelon-amber": [
    { src: PRODUCT_IMG.echelonRossTop, view: "top view" },
    { src: PRODUCT_IMG.echelonRossSide, view: "side view" },
    { src: PRODUCT_IMG.echelonRossTopZoom, view: "detail" },
    { src: PRODUCT_IMG.echelonRossMirror, view: "reflection" },
  ],
};


/**
 * The presentation box is identical for every SKU. The supplied file has a white
 * studio ground, which no blend mode can hide on an obsidian page, so we ship a
 * background-removed cut-out instead and render it plainly on --obsidian.
 */
export const PACKAGING_BOX = packagingBoxAsset.url;
export const PACKAGING_LABEL = "In its presentation box";

/**
 * Every SKU ends on the presentation box: it replaces the trailing placeholder
 * where one exists, otherwise it is appended as a fifth slot.
 */
export const PRODUCT_GALLERY: Record<string, GallerySlot[]> = Object.fromEntries(
  Object.entries(BASE_GALLERY).map(([slug, slots]) => {
    const boxSlot: GallerySlot = { src: PACKAGING_BOX, view: "in its presentation box" };
    const last = slots[slots.length - 1];
    return [slug, last && !last.src ? [...slots.slice(0, -1), boxSlot] : [...slots, boxSlot]];
  }),
);

/** Collection group shots — several watches together, used on collection pages. */
export const COLLECTION_SIDE: Record<string, string> = {
  oda: PRODUCT_IMG.odaSide,
  cresc: PRODUCT_IMG.crescSide,
  echelon: PRODUCT_IMG.echelonSide,
};

/** One real photograph per SKU (gallery slot one), keyed by slug. */
export const PRODUCT_PHOTO: Record<string, string> = Object.fromEntries(
  Object.entries(PRODUCT_GALLERY)
    .map(([slug, slots]) => [slug, slots[0]?.src])
    .filter(([, src]) => Boolean(src)),
) as Record<string, string>;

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

/** Home page collection tiles — Echelon uses the trio shot, it shows the range. */
export const HOME_COLLECTION_TILE: Record<string, string> = {
  ...COLLECTION_TILE,
  echelon: PRODUCT_IMG.echelonTrio,
};

export const photoFor = (slug: string) => PRODUCT_PHOTO[slug];
