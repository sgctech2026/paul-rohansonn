/**
 * Temporary replacement copy for the stub and utility pages
 * ("/journal", "/search", "/account", "/wishlist", 404).
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type MiscContent = {
  journal: { heading: string; body: string; button: string; imageLabels: string[] };
  search: {
    placeholder: string;
    prompt: string;
    suggestions: string[];
    empty: { heading: string; body: string; clear: string; shop: string };
  };
  account: { heading: string; body: string; button: string };
  wishlist: {
    heading: string;
    moveToCart: string;
    empty: { heading: string; body: string; button: string };
  };
  notFound: {
    heading: string;
    body: string;
    home: string;
    shop: string;
  };
};

const article = (n: string) => `Article ${n} — editorial crop, watch in an environment, muted contrast`;

export const MISC: MiscContent = {
  journal: {
    heading: "Journal",
    body: "This section is in development.",
    button: "Back to home",
    imageLabels: ["01", "02", "03", "04", "05", "06"].map(article),
  },
  search: {
    placeholder: "Search watches",
    prompt: "Start typing to search",
    suggestions: ["Apex", "Chronograph", "Titanium", "Skeleton"],
    empty: {
      heading: "No watches match that search",
      body: "Try a different term or browse the collection.",
      clear: "Clear search",
      shop: "Shop watches",
    },
  },
  account: {
    heading: "Account",
    body: "This section is in development.",
    button: "Back to home",
  },
  wishlist: {
    heading: "Wishlist",
    moveToCart: "Move to cart",
    empty: {
      heading: "Your wishlist is empty",
      body: "Save watches while you browse.",
      button: "Shop watches",
    },
  },
  notFound: {
    heading: "Page not found",
    body: "The page you are looking for does not exist or has moved.",
    home: "Back to home",
    shop: "Shop watches",
  },
};
