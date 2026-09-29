import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { COLLECTION_TILE } from "@/data/images";

export const COLLECTION_MENU = COLLECTIONS.map((collection) => ({
  ...collection,
  count: PRODUCTS.filter((product) => product.collectionSlug === collection.slug).length,
  tile: COLLECTION_TILE[collection.slug],
}));
