export type FooterLink = { label: string; href: string };

export type FooterContent = {
  tagline: string;
  newsletter: {
    heading: string;
    body: string;
    placeholder: string;
    button: string;
    success: string;
    error: string;
    consent: string;
  };
  columns: { heading: string; links: FooterLink[] }[];
  social: { label: string; href: string }[];
  copyright: string;
  paymentsLabel: string;
  payments: string[];
  // These duplicate entries in the LEGAL column and point at the same
  // stand-in destinations (/contact) until dedicated pages exist.
  bottomLinks: FooterLink[];
  announcement: string;
  /** Short lines for the looping ticker at the top of every page. */
  ticker: string[];
};

// Stand-in destinations pending their own routes: Terms of sale, Privacy policy,
// Cookie policy, Accessibility, Size guide, Shipping and delivery, and Returns
// all point at /contact until dedicated pages exist.
export const FOOTER: FooterContent = {
  tagline: "Precision engineered for those who move differently.",
  newsletter: {
    heading: "STAY IN THE LOOP",
    body: "New releases, stories, and exclusive updates.",
    placeholder: "Email address",
    button: "SUBSCRIBE",
    success: "You are on the list.",
    error: "Enter a valid email address",
    consent: "We do not share your details.",
  },
  columns: [
    {
      heading: "Shop",
      links: [
        { label: "All watches", href: "/shop" },
        { label: "ODA", href: "/collection/oda" },
        { label: "CRESC", href: "/collection/cresc" },
        { label: "ECHELON", href: "/collection/echelon" },
      ],
    },
    {
      heading: "About",
      links: [
        { label: "Our story", href: "/about" },
        { label: "Heritage", href: "/heritage" },
        { label: "Craftsmanship", href: "/about" },
      ],
    },
    {
      heading: "Customer Care",
      links: [
        { label: "Contact us", href: "/contact" },
        { label: "Shipping and delivery", href: "/contact" },
        { label: "Returns", href: "/contact" },
        { label: "Warranty and service", href: "/warranty-service" },
        { label: "Size guide", href: "/contact" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Terms of sale", href: "/contact" },
        { label: "Privacy policy", href: "/contact" },
        { label: "Cookie policy", href: "/contact" },
        { label: "Accessibility", href: "/contact" },
      ],
    },
  ],
  /**
   * Official profiles. Leave href as "#" until a profile exists: those entries
   * are hidden everywhere (footer and contact page) rather than shown as dead links.
   */
  social: [
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "Facebook", href: "https://www.facebook.com/paulrohansonwatches" },
    { label: "X", href: "#" },
  ],
  copyright: "© 2026 Paul Rohanson. All rights reserved.",
  paymentsLabel: "SECURE PAYMENT",
  payments: ["Visa", "Mastercard", "GCash", "Cash on Delivery"],
  bottomLinks: [
    { label: "Privacy", href: "/contact" },
    { label: "Terms", href: "/contact" },
    { label: "Accessibility", href: "/contact" },
  ],
  announcement: "Free insured shipping on orders over ₱7,500.00.",
  // each line repeats something the site already states (product data,
  // warranty section, FAQ, cart)
  ticker: [
    "Japanese automatic movement",
    "Sapphire crystal",
    "Two-year warranty",
    "Insured delivery, signed on arrival",
    "Cash on delivery available",
    "14-day returns",
  ],
};
