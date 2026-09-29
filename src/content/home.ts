/**
 * Home page ("/") copy. No strings are hardcoded in the route JSX.
 */

export type IconKey = "cog" | "gem" | "watch" | "droplet" | "shield" | "star";
export type IconItem = { icon: IconKey; title: string; body: string };

export const HOME = {
  hero: {
    eyebrow: "PREMIUM TIMEPIECES FOR MODERN AMBITION",
    line1: "WEAR YOUR",
    line2: "AMBITION.",
    line3: "OWN YOUR TIME.",
    body: "Precision, resilience, and the quiet confidence of those who know that true power lies in control.",
    cta: "EXPLORE COLLECTION",
    slideLabels: ["ODA collection", "Cresc collection", "Echelon collection"],
  },
  trust: [
    { icon: "cog", title: "JAPANESE AUTOMATIC", body: "High-precision mechanical movement." },
    { icon: "gem", title: "ROSE GOLD DETAILING", body: "Markers and hands in rose gold." },
    { icon: "watch", title: "PREMIUM LEATHER", body: "Full-grain strap, built to age well." },
    { icon: "droplet", title: "30M WATER RESISTANT", body: "Sealed for everyday wear." },
  ] as IconItem[],
  why: {
    eyebrow: "WHY PAUL ROHANSON",
    headingLine1: "BUILT FOR",
    headingLine2: "THE MOMENT",
    body: "Classic dress watches with Japanese automatic movements, rose gold detailing and full-grain leather. Made to be worn every day and kept for years.",
    cta: "LEARN MORE",
    cards: [
      {
        icon: "gem",
        title: "Precision Engineering",
        body: "Meticulous construction, regulated by hand and timed before dispatch.",
      },
      {
        icon: "shield",
        title: "Premium Materials",
        body: "Sapphire crystal, surgical-grade steel, and full-grain leather.",
      },
      {
        icon: "star",
        title: "Designed for Performance",
        body: "Built to be worn daily, sized to sit flat under a cuff.",
      },
    ] as IconItem[],
  },
  featured: {
    sku: "oda-aethereum",
    eyebrow: "FEATURED TIMEPIECE",
    heading: "ODA AETHEREUM",
    subheading: "DISCIPLINE. VALOR. MASTERY.",
    body: "Inspired by the spirit of the last samurai — precision, resilience, and the art of mastery. A watch for those who lead with honour and move with purpose.",
    specs: [
      { icon: "cog", title: "Japanese Automatic", body: "High-precision mechanical movement." },
      { icon: "gem", title: "Sapphire Crystal", body: "Scratch resistant." },
      { icon: "droplet", title: "Water Resistant", body: "Up to 30m." },
      { icon: "watch", title: "Premium Leather", body: "Full-grain strap." },
    ] as IconItem[],
    cta: "EXPLORE THIS MODEL",
  },
  craftsmanship: {
    eyebrow: "THE CRAFTSMANSHIP",
    heading: "PRECISION IN EVERY DETAIL",
    body: "Every timepiece is assembled with meticulous construction, a mechanical movement at its core, and finishing that holds up under close inspection.",
    cards: [
      { icon: "cog", title: "Japanese Movement", body: "For unmatched accuracy and reliability." },
      { icon: "gem", title: "Sapphire Crystal", body: "Scratch-resistant clarity that lasts." },
      { icon: "droplet", title: "Water Resistance", body: "Sealed for everyday wear." },
      { icon: "shield", title: "Two-Year Warranty", body: "Built to stand the test of time." },
    ] as IconItem[],
  },
  collection: {
    heading: "THE COLLECTION",
    link: "VIEW ALL",
    tiles: [
      { name: "ODA", slug: "oda", description: "Samurai discipline, drawn as a watch." },
      { name: "CRESC", slug: "cresc", description: "Precision, purpose and determination." },
      { name: "ECHELON", slug: "echelon", description: "Made for people who keep pushing further." },
    ],
  },
  closing: {
    headingLine1: "DEFINE YOUR",
    headingLine2: "LEGACY.",
    body: "Wear your ambition. Own your time. Find the piece that marks your next chapter.",
    cta: "JOIN OUR JOURNEY",
    imageLabel: "Lifestyle — wrist shot in natural light, warm tone, no face",
  },
};
