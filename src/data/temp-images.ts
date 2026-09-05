// Temporary stand-in photography. Swap per-instance when real assets arrive.
export const TEMP = {
  heroBg: "https://paulrohanson.b-cdn.net/Home/herobg.webp",
  landscapeSide: "https://paulrohanson.b-cdn.net/Home/landscapesidewatch.webp",
  landscape1: "https://paulrohanson.b-cdn.net/Home/landscapewatch1.webp",
  landscape2: "https://paulrohanson.b-cdn.net/Home/landscapewatch2.webp",
  portraitSide: "https://paulrohanson.b-cdn.net/Home/portraitsidewatch.webp",
  portrait1: "https://paulrohanson.b-cdn.net/Home/portraitwatch1.webp",
  portrait2: "https://paulrohanson.b-cdn.net/Home/portraitwatch2.webp",
  watchMain: "https://paulrohanson.b-cdn.net/Home/watchmainviolet.jpg",
  watchParts: "https://paulrohanson.b-cdn.net/Home/watchmainviolet(parts).jpg",
} as const;

export const PORTRAIT_POOL = [TEMP.portrait1, TEMP.portrait2, TEMP.portraitSide];
export const LANDSCAPE_POOL = [TEMP.landscape1, TEMP.landscape2, TEMP.landscapeSide];

export const portraitAt = (i: number) => PORTRAIT_POOL[i % PORTRAIT_POOL.length]!;
export const landscapeAt = (i: number) => LANDSCAPE_POOL[i % LANDSCAPE_POOL.length]!;

/** Product gallery order: front, three-quarter, caseback, wrist. */
export const GALLERY = [TEMP.watchMain, TEMP.portraitSide, TEMP.portrait2, TEMP.portrait1];
export const galleryAt = (i: number) => GALLERY[i % GALLERY.length]!;
export const isProductShot = (src?: string) =>
  src === TEMP.watchMain || src === TEMP.watchParts;
