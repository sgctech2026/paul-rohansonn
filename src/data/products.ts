export type Product = {
  slug: string;
  ref: string;
  /** Display name, "<Collection> <Variant>". */
  name: string;
  /** Full formal name. */
  fullName: string;
  collection: string;
  collectionSlug: string;
  finish: string;
  /** null until pricing is supplied — render "Price on request". */
  price: number | null;
  movement: string;
  waterResistance: string;
  strap: string;
  crystal: string;
  dial: string;
  markers: string;
  /** Not yet supplied — rendered as "[TBC]". */
  caseSize: string;
  caseThickness: string;
  material: string;
  powerReserve: string;
  calibre: string;
  weight: string;
  lugWidth: string;
  lugToLug: string;
  frequency: string;
  jewels: string;
  caseBack: string;
  caseShape: string;
  clasp: string;
  limited: boolean;
  inStock: boolean;
  description: string;
  /** Real photograph for this SKU (gallery slot one). */
  photo?: string | undefined;
  images: string[];
};

import { photoFor } from "./images";

export const TBC = "[TBC]";

/**
 * The single display order for collections site-wide: ODA, Cresc, Echelon.
 * Every surface (home tiles, shop rail/filters, footer, related rows) reads
 * this array — never hardcode the sequence in a component.
 */
export const COLLECTIONS = [
  { name: "ODA", slug: "oda", fullName: "ODA — The Last Samurai" },
  { name: "CRESC", slug: "cresc", fullName: "CRESC" },
  { name: "ECHELON", slug: "echelon", fullName: "ECHELON" },
];

export const FINISHES = ["Silver", "Black", "Gold", "Blue"];
export const MOVEMENTS = ["Japanese automatic mechanical"];
export const STRAPS = ["Premium leather"];

export const BRAND_TAGLINE = "Wear your ambition. Own your time. Define your legacy.";

const IMAGES = [
  "Front — dead-on, black background, even soft light, crown at 3 o'clock, rose gold markers catching light",
  "Three-quarter — 30° left, single hard key light across the dial, leather strap curving away",
  "Caseback — exhibition back, Japanese automatic movement visible, macro",
  "On the wrist — cropped forearm, natural light, leather strap and cuff, no face",
];

type Input = {
  slug: string;
  ref: string;
  name: string;
  fullName: string;
  collection: string;
  finish: string;
  description: string;
  dial?: string;
  markers?: string;
  material: string;
};

/** Shared specs for all nine SKUs. */
const SHARED = {
  calibre: "Miyota 8215", // VERIFY — placeholder spec, confirm with supplier before launch
  powerReserve: "40 hours", // VERIFY — placeholder spec, confirm with supplier before launch
  frequency: "21,600 vph", // VERIFY — placeholder spec, confirm with supplier before launch
  jewels: "21", // VERIFY — placeholder spec, confirm with supplier before launch
  caseBack: "Exhibition, screw-down", // VERIFY — placeholder spec, confirm with supplier before launch
  lugWidth: "20mm", // VERIFY — placeholder spec, confirm with supplier before launch
  clasp: "Pin buckle", // VERIFY — placeholder spec, confirm with supplier before launch
};

/** Per-collection specs. */
export const COLLECTION_SPECS: Record<string, { caseSize: string; caseThickness: string; lugToLug: string; weight: string; dial: string }> = {
  oda: {
    caseSize: "40mm", // VERIFY — placeholder spec, confirm with supplier before launch
    caseThickness: "11.2mm", // VERIFY — placeholder spec, confirm with supplier before launch
    lugToLug: "47mm", // VERIFY — placeholder spec, confirm with supplier before launch
    weight: "78g", // VERIFY — placeholder spec, confirm with supplier before launch
    dial: "Matte, applied rose gold markers",
  },
  cresc: {
    caseSize: "38mm", // VERIFY — placeholder spec, confirm with supplier before launch
    caseThickness: "10.4mm", // VERIFY — placeholder spec, confirm with supplier before launch
    lugToLug: "45mm", // VERIFY — placeholder spec, confirm with supplier before launch
    weight: "72g", // VERIFY — placeholder spec, confirm with supplier before launch
    dial: "Sunray, applied rose gold markers",
  },
  echelon: {
    caseSize: "41mm", // VERIFY — placeholder spec, confirm with supplier before launch
    caseThickness: "11.8mm", // VERIFY — placeholder spec, confirm with supplier before launch
    lugToLug: "48mm", // VERIFY — placeholder spec, confirm with supplier before launch
    weight: "82g", // VERIFY — placeholder spec, confirm with supplier before launch
    dial: "Sunray, applied rose gold markers",
  },
};

function make(p: Input): Product {
  const slug = COLLECTIONS.find((c) => c.name === p.collection)!.slug;
  const cs = COLLECTION_SPECS[slug]!;
  return {
    ...p,
    collectionSlug: COLLECTIONS.find((c) => c.name === p.collection)!.slug,
    price: null,
    movement: "Japanese automatic mechanical",
    waterResistance: "30m",
    strap: "Full-grain leather",
    crystal: "Sapphire, anti-reflective coating",
    markers: "Rose gold",
    ...SHARED,
    caseShape: "Round",
    caseSize: cs.caseSize,
    caseThickness: cs.caseThickness,
    lugToLug: cs.lugToLug,
    weight: cs.weight,
    dial: p.dial ? `${p.dial}, ${cs.dial.split(",")[0]!.toLowerCase()}, applied rose gold markers` : cs.dial,
    material: p.material, // VERIFY — placeholder spec, confirm with supplier before launch
    limited: false,
    inStock: true,
    photo: photoFor(p.slug),
    images: IMAGES,
  };
}

export const PRODUCTS: Product[] = [
  make({
    slug: "oda-aethereum",
    material: "Stainless steel, brushed and polished",
    ref: "PR-ODA-01",
    name: "ODA Aethereum",
    fullName: "ODA Aethereum — The Last Samurai",
    collection: "ODA",
    finish: "Silver",
    markers: "Rose gold",
    description: "Silver case with rose gold markers on premium leather.",
  }),
  make({
    slug: "oda-obsidian",
    material: "Black PVD-coated stainless steel",
    ref: "PR-ODA-02",
    name: "ODA Obsidian",
    fullName: "ODA Obsidian — The Last Samurai",
    collection: "ODA",
    finish: "Black",
    markers: "Rose gold",
    description: "Blackened case with rose gold markers on premium leather.",
  }),
  make({
    slug: "oda-auryn",
    material: "Gold-tone stainless steel",
    ref: "PR-ODA-03",
    name: "ODA Auryn",
    fullName: "ODA Auryn — The Last Samurai",
    collection: "ODA",
    finish: "Gold",
    markers: "Rose gold",
    description: "Gold case with rose gold markers on premium leather.",
  }),
  make({
    slug: "cresc-hyde",
    material: "Stainless steel, brushed",
    ref: "PR-CRS-01",
    name: "Cresc Hyde",
    fullName: "Cresc Hyde",
    collection: "CRESC",
    finish: "Silver",
    markers: "Rose gold",
    description: "Silver case with rose gold markers and hands.",
  }),
  make({
    slug: "cresc-liszt",
    material: "Stainless steel",
    ref: "PR-CRS-02",
    name: "Cresc Liszt",
    fullName: "Cresc Liszt",
    collection: "CRESC",
    finish: "Blue",
    dial: "Blue",
    markers: "Rose gold",
    description: "Blue dial with rose gold markers and hands.",
  }),
  make({
    slug: "cresc-ross",
    material: "Gold-tone stainless steel",
    ref: "PR-CRS-03",
    name: "Cresc Ross",
    fullName: "Cresc Ross",
    collection: "CRESC",
    finish: "Gold",
    markers: "Rose gold",
    description: "Gold case with rose gold markers and hands.",
  }),
  make({
    slug: "echelon-dusk",
    material: "Stainless steel, brushed",
    ref: "PR-ECH-01",
    name: "Echelon Dusk",
    fullName: "Echelon Dusk",
    collection: "ECHELON",
    finish: "Silver",
    description: "Silver case, Japanese automatic, on premium leather.",
  }),
  make({
    slug: "echelon-midnight",
    material: "Stainless steel",
    ref: "PR-ECH-02",
    name: "Echelon Midnight",
    fullName: "Echelon Midnight",
    collection: "ECHELON",
    finish: "Blue",
    dial: "Sapphire blue",
    description: "Sapphire blue dial and Japanese automatic movement.",
  }),
  make({
    slug: "echelon-amber",
    material: "Gold-tone stainless steel",
    ref: "PR-ECH-03",
    name: "Echelon Amber",
    fullName: "Echelon Amber",
    collection: "ECHELON",
    finish: "Gold",
    description: "Gold case, Japanese automatic, on premium leather.",
  }),
];
