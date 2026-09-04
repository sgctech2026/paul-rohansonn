export type Product = {
  slug: string;
  ref: string;
  name: string;
  collection: string;
  collectionSlug: string;
  price: number;
  caseSize: number;
  movement: string;
  material: string;
  waterResistance: string;
  strap: string;
  limited: boolean;
  inStock: boolean;
  description: string;
  images: string[];
};

export const COLLECTIONS = [
  { name: "Apex Series", slug: "apex-series" },
  { name: "Velocity Series", slug: "velocity-series" },
  { name: "Racing Chronograph", slug: "racing-chronograph" },
  { name: "Skeleton Series", slug: "skeleton-series" },
];

export const CASE_SIZES = [38, 40, 41, 42, 44];
export const MOVEMENTS = ["Automatic", "Automatic chronograph", "Hand-wound skeleton"];
export const MATERIALS = ["Steel", "Titanium", "Carbon", "Ceramic"];

const IMAGES = [
  "Front — dead-on, black background, even soft light, crown at 3 o'clock",
  "Three-quarter — 30° left, single hard key light raking across the dial",
  "Caseback — movement visible, macro, shallow depth of field",
  "On the wrist — cropped forearm, natural light, dark sleeve, no face",
];

function make(p: Omit<Product, "images" | "collectionSlug" | "slug"> & { slug: string }): Product {
  return {
    ...p,
    collectionSlug: COLLECTIONS.find((c) => c.name === p.collection)!.slug,
    images: IMAGES,
  };
}

export const PRODUCTS: Product[] = [
  make({
    slug: "apex-01",
    ref: "PR-A01",
    name: "Apex 01",
    collection: "Apex Series",
    price: 185000,
    caseSize: 38,
    movement: "Automatic",
    material: "Steel",
    waterResistance: "50m",
    strap: "Steel bracelet",
    limited: false,
    inStock: true,
    description: "A clean three-hand dial built around a single unbroken line.",
  }),
  make({
    slug: "apex-02",
    ref: "PR-A02",
    name: "Apex 02",
    collection: "Apex Series",
    price: 265000,
    caseSize: 40,
    movement: "Automatic",
    material: "Titanium",
    waterResistance: "100m",
    strap: "Titanium bracelet",
    limited: false,
    inStock: true,
    description: "The same geometry in a smaller case, sized for a slimmer wrist.",
  }),
  make({
    slug: "apex-03",
    ref: "PR-A03",
    name: "Apex 03",
    collection: "Apex Series",
    price: 340000,
    caseSize: 41,
    movement: "Automatic",
    material: "Ceramic",
    waterResistance: "200m",
    strap: "Rubber strap",
    limited: false,
    inStock: false,
    description: "A brushed titanium execution with a matte anthracite dial.",
  }),
  make({
    slug: "velocity-01",
    ref: "PR-V01",
    name: "Velocity 01",
    collection: "Velocity Series",
    price: 410000,
    caseSize: 40,
    movement: "Automatic",
    material: "Steel",
    waterResistance: "100m",
    strap: "Leather strap",
    limited: false,
    inStock: true,
    description: "A tachymeter bezel and a dial laid out for reading speed.",
  }),
  make({
    slug: "velocity-02",
    ref: "PR-V02",
    name: "Velocity 02",
    collection: "Velocity Series",
    price: 485000,
    caseSize: 42,
    movement: "Automatic chronograph",
    material: "Titanium",
    waterResistance: "100m",
    strap: "Rubber strap",
    limited: true,
    inStock: true,
    description: "Contrasting subdials on a vertically brushed surface.",
  }),
  make({
    slug: "velocity-03",
    ref: "PR-V03",
    name: "Velocity 03",
    collection: "Velocity Series",
    price: 560000,
    caseSize: 44,
    movement: "Automatic",
    material: "Carbon",
    waterResistance: "200m",
    strap: "Rubber strap",
    limited: false,
    inStock: true,
    description: "A lightweight carbon case built for weight above all else.",
  }),
  make({
    slug: "racing-01",
    ref: "PR-C01",
    name: "Racing Chronograph 01",
    collection: "Racing Chronograph",
    price: 640000,
    caseSize: 41,
    movement: "Automatic chronograph",
    material: "Steel",
    waterResistance: "50m",
    strap: "Leather strap",
    limited: false,
    inStock: true,
    description: "A two-register chronograph with a pulsation scale.",
  }),
  make({
    slug: "racing-02",
    ref: "PR-C02",
    name: "Racing Chronograph 02",
    collection: "Racing Chronograph",
    price: 720000,
    caseSize: 42,
    movement: "Automatic chronograph",
    material: "Carbon",
    waterResistance: "100m",
    strap: "Rubber strap",
    limited: false,
    inStock: true,
    description: "Column-wheel timing under a domed sapphire crystal.",
  }),
  make({
    slug: "racing-03",
    ref: "PR-C03",
    name: "Racing Chronograph 03",
    collection: "Racing Chronograph",
    price: 860000,
    caseSize: 44,
    movement: "Automatic chronograph",
    material: "Ceramic",
    waterResistance: "200m",
    strap: "Steel bracelet",
    limited: true,
    inStock: true,
    description: "A ceramic bezel and a lume-filled minute track.",
  }),
  make({
    slug: "skeleton-01",
    ref: "PR-S01",
    name: "Skeleton 01",
    collection: "Skeleton Series",
    price: 940000,
    caseSize: 38,
    movement: "Hand-wound skeleton",
    material: "Titanium",
    waterResistance: "50m",
    strap: "Leather strap",
    limited: false,
    inStock: true,
    description: "The movement left exposed on both sides of the case.",
  }),
  make({
    slug: "skeleton-02",
    ref: "PR-S02",
    name: "Skeleton 02",
    collection: "Skeleton Series",
    price: 1080000,
    caseSize: 40,
    movement: "Hand-wound skeleton",
    material: "Carbon",
    waterResistance: "50m",
    strap: "Leather strap",
    limited: false,
    inStock: true,
    description: "An openworked bridge structure finished by hand.",
  }),
  make({
    slug: "skeleton-03",
    ref: "PR-S03",
    name: "Skeleton 03",
    collection: "Skeleton Series",
    price: 1250000,
    caseSize: 41,
    movement: "Hand-wound skeleton",
    material: "Ceramic",
    waterResistance: "100m",
    strap: "Rubber strap",
    limited: false,
    inStock: true,
    description: "A hand-wound skeleton in a 38mm case.",
  }),
];

export const PRICE_MIN = 185000;
export const PRICE_MAX = 1250000;
