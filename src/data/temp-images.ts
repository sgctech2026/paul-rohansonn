// Temporary stand-in photography. Only files that are NOT the tonneau skeleton
// watch remain here. Where no real photograph exists yet, the helpers return
// undefined so WireImage renders its labelled placeholder frame — a visible gap
// is correct until the real shot arrives.
export const TEMP = {
  // The file on the CDN is "bghero.webp". This used to read "herobg.webp",
  // which 404s, so every section using it fell back to a wireframe placeholder.
  heroBg: "https://paulrohanson.b-cdn.net/Home/bghero.webp",
  landscape1: "https://paulrohanson.b-cdn.net/Home/landscapewatch1.webp",
  landscape2: "https://paulrohanson.b-cdn.net/Home/landscapewatch2.webp",
} as const;

export const portraitAt = (_i: number): string | undefined => undefined;
export const landscapeAt = (_i: number): string | undefined => undefined;
export const galleryAt = (_i: number): string | undefined => undefined;
