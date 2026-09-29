/**
 * Temporary replacement copy for the product details page ("/product/:slug").
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type ProductContent = {
  description: { shared: string };
  variants: { sizeHelperPrefix: string; sizeHelperLink: string };
  assurance: string[];
  movement: { heading: string; body: string; imageLabel: string };
  wrist: { heading: string; body: string };
  sizeGuide: { heading: string; body: string; rows: { wrist: string; size: string; collection: string }[]; closing: string; close: string };
  materials: {
    heading: string;
    items: { caption: string; body: string; imageLabel: string }[];
  };
  dimensions: { heading: string; imageLabel: string };
  accordions: { title: string; body: string }[];
  reviews: {
    heading: string;
    summary: string;
    items: { title: string; body: string; author: string }[];
    button: string;
  };
  related: { heading: string };
  notFound: { heading: string; body: string; button: string };
};

export const PRODUCT: ProductContent = {
  description: {
    shared:
      "Assembled and regulated before dispatch, then delivered in a protective case with its warranty card.",
  },
  variants: {
    sizeHelperPrefix: "Not sure of your size? See the ",
    sizeHelperLink: "size guide",
  },
  assurance: [
    "Free insured shipping nationwide",
    "2-year international warranty",
    "14-day returns",
  ],
  movement: {
    heading: "THE MOVEMENT",
    body: "A Japanese automatic calibre, wound by the motion of the wrist and visible through the exhibition case back. No battery, no winding routine — it keeps time as long as it is worn.",
    imageLabel: "Movement — caseback macro, bridges and jewels in focus, dark field",
  },
  wrist: {
    heading: "ON THE WRIST",
    body: "Sized to sit flat under a cuff. A 38 to 41mm case suits most wrists between 15 and 19cm — measure yours before choosing between collections.",
  },
  sizeGuide: {
    heading: "FINDING YOUR SIZE",
    body: "Measure your wrist circumference with a tape measure, just above the wrist bone.",
    rows: [
      { wrist: "15 – 16cm", size: "38mm", collection: "Cresc" },
      { wrist: "16 – 18cm", size: "40mm", collection: "ODA" },
      { wrist: "17 – 19cm", size: "41mm", collection: "Echelon" },
    ],
    closing: "Between sizes, the smaller case wears more comfortably under a cuff.",
    close: "Close size guide",
  },
  materials: {
    heading: "MATERIALS",
    items: [
      {
        caption: "Case",
        body: "Stainless steel, brushed across the flanks and polished at the bezel, so the two surfaces read differently as the light moves.",
        imageLabel: "Case — edge macro, brushed-to-polished transition, raking light",
      },
      {
        caption: "Crystal",
        body: "Sapphire, with anti-reflective coating on the inner face. It resists scratching but is not unbreakable.",
        imageLabel: "Crystal — angled reflection showing anti-reflective coating tint",
      },
      {
        caption: "Strap",
        body: "Full-grain leather, which darkens and softens with wear rather than cracking.",
        imageLabel: "Strap — coiled flat on dark surface, texture and stitching visible",
      },
    ],
  },
  dimensions: {
    heading: "DIMENSIONS",
    imageLabel:
      "Technical drawing — side profile, white line art on dark ground, dimension callouts",
  },
  accordions: [
    {
      title: "Shipping and delivery",
      body: "Orders are dispatched within two business days and delivered by insured courier, typically in three to five business days nationwide. A signature is required on delivery.",
    },
    {
      title: "Warranty and service",
      body: "Every timepiece carries a two-year warranty covering mechanical defects and factory assembly faults. Servicing, strap replacement, and repairs are handled through client care.",
    },
  ],
  reviews: {
    heading: "Reviews",
    summary: "Based on 24 reviews",
    items: [
      {
        title: "Better in person",
        body: "Photos do not do the finishing justice. The case edges are sharp and the dial has real depth in daylight.",
        author: "Michael D.",
      },
      {
        title: "Comfortable for daily wear",
        body: "Sits flat and does not catch on a cuff. I have worn it every day for two months.",
        author: "Andrea L.",
      },
      {
        title: "Solid buy",
        body: "Arrived quickly and well packed. Keeping good time so far.",
        author: "Rafael S.",
      },
    ],
    button: "Load more reviews",
  },
  related: { heading: "You may also like" },
  notFound: {
    heading: "Watch not found",
    body: "This reference is no longer available or the link is incorrect.",
    button: "Back to shop",
  },
};
