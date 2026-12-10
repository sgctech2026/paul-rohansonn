import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { PRODUCT_PHOTO } from "@/data/images";
import { tintFor, tintVars } from "@/data/tints";

/** One watch per collection for the bands (photos kept in the project). */
const BAND_PHOTO: Record<string, string | undefined> = {
  oda: PRODUCT_PHOTO["oda-aethereum"],
  cresc: PRODUCT_PHOTO["cresc-liszt"],
  echelon: PRODUCT_PHOTO["echelon-dusk"],
};

/**
 * Phone only: the three collections as full-width dark bands stacked one
 * under the other, the name on the left and a watch fading in on the right.
 * Each opens its collection.
 */
export function CollectionBands() {
  return (
    <nav aria-label="Collections" className="pr-shell md:hidden">
      <ul className="sb-list">
        {COLLECTIONS.map((c) => {
          const count = PRODUCTS.filter((p) => p.collectionSlug === c.slug).length;
          return (
            <li key={c.slug} style={tintVars(tintFor(c.slug))}>
              <Link to="/collection/$slug" params={{ slug: c.slug }} className="sb-band">
                {BAND_PHOTO[c.slug] && (
                  <img src={BAND_PHOTO[c.slug]} alt="" aria-hidden="true" loading="lazy" />
                )}
                <span className="sb-copy">
                  <span className="sb-name">{c.name}</span>
                  <span className="sb-sub">
                    {count} {count === 1 ? "reference" : "references"}
                  </span>
                </span>
                <ChevronRight size={16} aria-hidden="true" className="sb-chev" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
