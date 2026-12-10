/**
 * Temporary replacement copy for the product details page ("/product/:slug").
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type ProductContent = {
  description: {
    shared: string;
    /**
     * The same promise as `shared`, broken into its three steps for the strip
     * under the product hero. Keep the two in sync — add nothing `shared` does not say.
     */
    steps: { title: string; body: string }[];
  };
  variants: { sizeHelperPrefix: string; sizeHelperLink: string };
  assurance: string[];
  movement: { heading: string; body: string; imageLabel: string };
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
    steps: [
      { title: "Assembled", body: "Put together before it is dispatched." },
      { title: "Regulated", body: "Timed and adjusted before it leaves." },
      { title: "Delivered", body: "In a protective case, with its warranty card." },
    ],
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
    heading: "The movement",
    body: "A mechanical calibre, visible through the caseback, finished on surfaces that are only seen when the watch is off the wrist.",
    imageLabel: "Movement — caseback macro, bridges and jewels in focus, dark field",
  },
  materials: {
    heading: "Materials",
    items: [
      {
        caption: "Case",
        body: "Brushed and polished surfaces on a single block of metal.",
        imageLabel: "Case — edge macro, brushed-to-polished transition, raking light",
      },
      {
        caption: "Crystal",
        body: "Sapphire, with anti-reflective coating on the inner face.",
        imageLabel: "Crystal — angled reflection showing anti-reflective coating tint",
      },
      {
        caption: "Strap",
        body: "Interchangeable, fitted with a quick-release spring bar.",
        imageLabel: "Strap — coiled flat on dark surface, texture and stitching visible",
      },
    ],
  },
  dimensions: {
    heading: "Dimensions",
    imageLabel:
      "Technical drawing — side profile, white line art on dark ground, dimension callouts",
  },
  accordions: [
    {
      title: "Shipping and delivery",
      body: "Orders are dispatched within two business days and delivered insured. Delivery times vary by location and are confirmed at checkout.",
    },
    {
      title: "Warranty and service",
      body: "Every timepiece carries a two-year international warranty covering mechanical defects. Servicing and repairs are handled through our client care team.",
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
