import { PRODUCTS } from "@/data/products";
import { PRODUCT_PHOTO } from "@/data/images";

export type NavKey = "collection" | "shop" | "about" | "support";

/** Main navigation. Home is carried by the logo; Journal returns once it has articles. */
export const NAV_ITEMS: { key: NavKey; label: string; to: "/collection" | "/shop" | "/about" | "/contact" }[] = [
  { key: "collection", label: "Collection", to: "/collection" },
  { key: "shop", label: "Shop", to: "/shop" },
  { key: "about", label: "About", to: "/about" },
  { key: "support", label: "Support", to: "/contact" },
];

export const COLLECTION_PANEL = { viewAll: "VIEW ALL COLLECTIONS", mobileViewAll: "View all collections" };

const SHOP_PICKS = ["oda-aethereum", "oda-obsidian", "cresc-hyde", "cresc-liszt", "echelon-dusk", "echelon-midnight"];

const prices = PRODUCTS.map((p) => p.price).filter((p): p is number => p !== null);
const peso = (n: number) => `₱${n.toLocaleString("en-PH")}`;

export const SHOP_PANEL = {
  eyebrow: "BROWSE ALL TIMEPIECES",
  products: SHOP_PICKS.map((slug) => PRODUCTS.find((p) => p.slug === slug)!).map((p) => ({
    slug: p.slug,
    name: p.name,
    photo: PRODUCT_PHOTO[p.slug],
  })),
  count: `${PRODUCTS.length} timepieces`,
  priceRange:
    prices.length === PRODUCTS.length
      ? `${peso(Math.min(...prices))} – ${peso(Math.max(...prices))}`
      : "Price on request",
  cta: "SHOP ALL",
};

export const ABOUT_PANEL = {
  imageLabel: "Brand — atelier or wrist shot",
  quote:
    "Discipline, mastery, and the quiet confidence of those who know that true power lies in control.",
  eyebrow: "OUR STORY",
  cta: "OUR STORY",
};

export const SUPPORT_PANEL_COPY = { eyebrow: "HOW CAN WE HELP", cta: "CONTACT US" };

export const SUPPORT_PANEL: { label: string; to: "/contact" | "/warranty-service" }[] = [
  { label: "Contact us", to: "/contact" },
  { label: "Warranty and service", to: "/warranty-service" },
  { label: "Shipping and delivery", to: "/contact" },
  { label: "FAQ", to: "/contact" },
];
