/**
 * Temporary replacement copy for the shop page ("/shop").
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type ShopContent = {
  intro: { heading: string; body: string };
  filters: { priceHelper: string };
  empty: { heading: string; body: string; button: string };
  pagination: { progress: (shown: number, total: number) => string; end: (total: number) => string; button: string };
};

export const SHOP: ShopContent = {
  intro: {
    heading: "The collection",
    body: "Every Paul Rohanson timepiece is built around the same principle — mechanical precision, worn without ceremony. Browse the full range below.",
  },
  filters: {
    priceHelper: "Prices shown include VAT.",
  },
  empty: {
    heading: "No watches match these filters",
    body: "Try removing a filter or clearing them all.",
    button: "Clear all filters",
  },
  pagination: {
    progress: (shown, total) => `Showing ${shown} of ${total}`,
    end: (total) => `You have seen all ${total} watches`,
    button: "Load more",
  },
};
