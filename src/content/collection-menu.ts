import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { COLLECTION_HERO, COLLECTION_TILE } from "@/data/images";

const PREVIEW_COPY: Record<string, { description: string; subtitle: string }> = {
  oda: {
    description: "Discipline, valour, and the art of mastery.",
    subtitle: "ODA — THE LAST SAMURAI",
  },
  cresc: {
    description: "A reflection of the path you carve.",
    subtitle: "CRESC — DEFINE YOUR PATH",
  },
  echelon: {
    description: "Quiet confidence, and the will to push further.",
    subtitle: "ECHELON — QUIET CONFIDENCE",
  },
};

export const COLLECTION_MENU = COLLECTIONS.map((collection) => ({
  ...collection,
  count: PRODUCTS.filter((product) => product.collectionSlug === collection.slug).length,
  tile: COLLECTION_TILE[collection.slug],
  hero: COLLECTION_HERO[collection.slug],
  ...PREVIEW_COPY[collection.slug],
}));
