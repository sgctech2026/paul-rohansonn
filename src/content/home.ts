/**
 * Temporary replacement copy for the home page ("/").
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type HomeContent = {
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    body: string;
    primaryCta: string;
    backgroundLabel: string;
    midLabel: string;
    productLabel: string;
    features: { title: string; body: string }[];
  };
  brandPromise: { heading: string; items: { heading: string; body: string }[] };
  featured: {
    eyebrow: string;
    sku: string;
    crystal: string;
    cta: string;
    backdropLabel: string;
    productLabel: string;
  };
  craftsmanship: { heading: string; body: string; stats: string[] };
  collection: {
    heading: string;
    link: string;
    exploreLabel: string;
    tiles: { name: string; slug: string; description: string }[];
  };
  heritage: { heading: string; body: string; cta: string };
  materials: { heading: string; captions: string[] };
  onTheWrist: { heading: string; body: string; cta: string };
  testimonials: { heading: string; items: { quote: string; attribution: string }[] };
  limited: { heading: string; body: string; availability: string; cta: string };
  warranty: { heading: string; items: string[] };
  finalCta: { heading: string; body: string; cta: string };
};

export const HOME: HomeContent = {
  hero: {
    eyebrow: "ENGINEERED FOR EXCELLENCE.",
    headingLine1: "TIMEPIECES",
    headingLine2: "BEYOND TIME.",
    body: "Where motorsport engineering meets horological mastery. Built for those who drive beyond limits.",
    primaryCta: "EXPLORE COLLECTION",
    backgroundLabel:
      "Hero environment — violet and slate sky at dusk, horizontal motion streaks sweeping right to left, wet asphalt reflection at the base, deep shadow in the upper left corner, no vehicles, no product",
    midLabel:
      "Hero mid-ground — low silhouette of a generic sports car in motion, three-quarter front, heavy motion blur on the wheels and background, no visible badge, grille, or number plate, lit from the left",
    productLabel:
      "Hero product — tonneau case, three-quarter angle tilted 15\u00b0 left, exposed skeleton movement with violet bridges, brushed steel case, black rubber strap curving away, hard key light from upper left, soft fill from the right, cut out on transparent ground with a grounded shadow beneath",
    features: [
      { title: "PRECISION ENGINEERED", body: "Built with uncompromising accuracy and performance." },
      { title: "BOLD & DISTINCTIVE", body: "Striking design inspired by performance and power." },
      { title: "PREMIUM QUALITY", body: "The finest materials crafted for lasting excellence." },
      { title: "BUILT TO ENDURE", body: "Engineered to perform, designed to last generations." },
    ],
  },
  brandPromise: { heading: string; items: { heading: string; body: string }[] };
  featured: {
    eyebrow: string;
    sku: string;
    crystal: string;
    cta: string;
    backdropLabel: string;
    productLabel: string;
  };
  craftsmanship: { heading: string; body: string; stats: string[] };
  collection: {
    heading: string;
    link: string;
    exploreLabel: string;
    tiles: { name: string; slug: string; description: string }[];
  };
  heritage: { heading: string; body: string; cta: string };
  materials: { heading: string; captions: string[] };
  onTheWrist: { heading: string; body: string; cta: string };
  testimonials: { heading: string; items: { quote: string; attribution: string }[] };
  limited: { heading: string; body: string; availability: string; cta: string };
  warranty: { heading: string; items: string[] };
  finalCta: { heading: string; body: string; cta: string };
};

export const HOME: HomeContent = {
  hero: {
    eyebrow: "ENGINEERED FOR EXCELLENCE.",
    headingLine1: "TIMEPIECES",
    headingLine2: "BEYOND TIME.",
    body: "Where motorsport engineering meets horological mastery. Built for those who drive beyond limits.",
    primaryCta: "EXPLORE COLLECTION",
    backgroundLabel:
      "Hero environment — dark violet silk drapery, motion streaks, deep shadow, no product, no vehicles",
    productLabel:
      "Hero product — tonneau case, three-quarter angle, exposed skeleton movement, hard key light from upper left, drop shadow on dark ground, soft radial darkening behind the case",
  },
  brandPromise: {
    heading: "Built for the moment",
    items: [
      {
        heading: "Precision Engineering",
        body: "Mechanical movements, regulated by hand and timed before dispatch. Nothing leaves until it keeps time.",
      },
      {
        heading: "Premium Materials",
        body: "Sapphire crystal, surgical-grade steel, and titanium. Chosen for how they wear over years, not how they photograph.",
      },
      {
        heading: "Designed for Performance",
        body: "Built to be worn daily. Sealed, tested, and sized to sit flat under a cuff.",
      },
    ],
  },
  featured: {
    eyebrow: "FEATURED TIMEPIECE",
    sku: "apex-01",
    crystal: "Sapphire crystal",
    cta: "DISCOVER THIS MODEL",
    backdropLabel:
      "Featured backdrop — violet silk folds in deep shadow, heavily out of focus, no product",
    productLabel:
      "Featured product — tonneau case three-quarter, exposed movement, hard key light upper left, deep shadow beneath, cut out on dark ground",
  },
  craftsmanship: {
    heading: "Precision in every detail",
    body: "Every timepiece is assembled with meticulous construction, a mechanical movement at its core, premium finishing across every surface, and an attention to detail that holds up under close inspection.",
    stats: ["Mechanical Movement", "Hand-Finished"],
  },
  collection: {
    heading: "The collection",
    link: "View all",
    exploreLabel: "Explore",
    tiles: [
      {
        name: "Apex Series",
        slug: "apex-series",
        description: "Clean geometry built around a single, deliberate line.",
      },
      {
        name: "Velocity Series",
        slug: "velocity-series",
        description: "Motion made legible on the dial.",
      },
      {
        name: "Racing Chronograph",
        slug: "racing-chronograph",
        description: "Timing instruments shaped by the circuit.",
      },
      {
        name: "Skeleton Series",
        slug: "skeleton-series",
        description: "The movement, left in full view.",
      },
    ],
  },
  heritage: {
    heading: "Rooted in performance",
    body: "Drawn from motorsport — the engineering, the movement, the pursuit of speed — and translated into a timepiece.",
    cta: "Our heritage",
  },
  materials: {
    heading: "Engineered with purpose",
    captions: ["Sapphire Crystal", "Stainless Steel", "Precision Movement", "Premium Straps"],
  },
  onTheWrist: {
    heading: "Made to be worn",
    body: "Built for daily wear, sized to sit well, and finished to be seen up close.",
    cta: "Find your timepiece",
  },
  testimonials: {
    heading: "Worn with confidence",
    items: [
      {
        quote:
          "The finishing is better than watches at twice the price. It has become the one I reach for.",
        attribution: "Marco D.",
      },
      {
        quote:
          "Sits perfectly on a 7-inch wrist and the movement is smooth. Delivery was quick and well packed.",
        attribution: "Andrea L.",
      },
      {
        quote: "Bought the chronograph for daily wear. Six months in and it still looks new.",
        attribution: "Rafael S.",
      },
    ],
  },
  limited: {
    heading: "Built for the few",
    body: "A limited production run, finished individually and numbered. Once the run is complete, it will not be repeated.",
    availability: "XXX of XXX pieces remaining",
    cta: "Discover limited edition",
  },
  warranty: {
    heading: "Protected beyond purchase",
    items: ["2-Year Warranty", "Secure Delivery", "Dedicated Support", "Service & Maintenance"],
  },
  finalCta: {
    heading: "Your time starts here",
    body: "Discover a timepiece designed to move with you.",
    cta: "Shop Paul Rohanson",
  },
};
