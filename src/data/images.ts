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
