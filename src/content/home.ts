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
  craftsmanship: {
    heading: string;
    body: string;
    features: { icon: "cog" | "rotate" | "diamond" | "droplet"; title: string; body: string }[];
  };
  collection: {
    heading: string;
    link: string;
    exploreLabel: string;
    tiles: { name: string; slug: string; description: string }[];
  };
  heritage: { heading: string; body: string; cta: string };
  materials: { heading: string; captions: { caption: string; body: string }[] };
  onTheWrist: { heading: string; body: string; cta: string };
  testimonials: { heading: string; items: { quote: string; attribution: string }[] };
  limited: { heading: string; body: string; availability: string; cta: string };
  warranty: { heading: string; items: { title: string; body: string }[] };
  faq: {
    heading: string;
    body: string;
    items: { question: string; answer: string }[];
  };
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
    features: [
      {
        icon: "cog",
        title: "Skeleton movement",
        body: "Open-worked design reveals the mechanics within.",
      },
      {
        icon: "rotate",
        title: "Automatic movement",
        body: "Self-winding, powered by the motion of the wrist.",
      },
      {
        icon: "diamond",
        title: "Sapphire crystal",
        body: "Scratch-resistant, with exceptional clarity.",
      },
      {
        icon: "droplet",
        title: "Water resistant 50m",
        body: "Sealed and tested as a complete system.",
      },
    ],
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
    captions: [
      {
        caption: "Sapphire Crystal",
        body: "Anti-reflective on the inner face, so the dial reads clearly at an angle.",
      },
      {
        caption: "Stainless Steel",
        body: "Surgical-grade, brushed and polished in the same pass to hold its edges.",
      },
      {
        caption: "Precision Movement",
        body: "Assembled, timed, and rested before the caseback goes on.",
      },
      {
        caption: "Premium Straps",
        body: "Leather and vulcanised rubber, fitted with quick-release bars.",
      },
    ],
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
    // Production run figures pending — do not publish a count until confirmed.
    availability: "[Remaining pieces to be confirmed]",
    cta: "Discover limited edition",
  },
  warranty: {
    heading: "Protected beyond purchase",
    items: [
      {
        title: "2-Year Warranty",
        body: "Worldwide coverage against mechanical and assembly faults.",
      },
      { title: "Secure Delivery", body: "Insured courier, signature required on arrival." },
      { title: "Dedicated Support", body: "One team, from purchase through servicing." },
      {
        title: "Service & Maintenance",
        body: "Regulation, refinishing, and repairs handled in house.",
      },
    ],
  },
  faq: {
    heading: "Questions, answered",
    body: "The things buyers ask before ordering. If yours is not here, the full list sits on the contact page.",
    items: [
      {
        question: "How long does delivery take?",
        answer:
          "Orders are dispatched within two business days and delivered in three to five business days nationwide.",
      },
      {
        question: "Is cash on delivery available?",
        answer: "Yes, nationwide. A ₱100 handling fee applies at checkout.",
      },
      {
        question: "What does the warranty cover?",
        answer:
          "Mechanical defects and factory assembly faults for two years from the date of purchase.",
      },
      {
        question: "Can I return a watch?",
        answer:
          "Yes, within fourteen days of delivery, provided it is unworn and in its original packaging.",
      },
    ],
  },
  finalCta: {
    heading: "Your time starts here",
    body: "Discover a timepiece designed to move with you.",
    cta: "Shop Paul Rohanson",
  },
};
