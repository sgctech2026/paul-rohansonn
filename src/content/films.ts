/**
 * Short vertical films shown in the shop's "In motion" carousel.
 * Files live in public/videos. Titles name the collection only: the exact
 * model in each clip has not been confirmed, so do not add model names
 * (or product links) until it has.
 *
 * `codec` is set only when a file is not plain H.264: browsers that cannot
 * play it simply skip that film.
 */
export type Film = {
  src: string;
  /** Cover frame (public/videos/posters), shown before and between plays. */
  poster: string;
  title: string;
  collection: string;
  collectionSlug: string;
  seconds: number;
  codec?: string;
};

export const FILMS: Film[] = [
  {
    src: "/videos/reel-1.mp4",
    poster: "/videos/posters/reel-1.jpg",
    title: "Three reasons",
    collection: "All collections",
    collectionSlug: "",
    seconds: 15,
  },
  {
    src: "/videos/reel-2.mp4",
    poster: "/videos/posters/reel-2.jpg",
    title: "On the wrist",
    collection: "ODA",
    collectionSlug: "oda",
    seconds: 28,
    // VP9 inside MP4: re-export as H.264 to reach every browser
    codec: 'video/mp4; codecs="vp09.00.10.08"',
  },
  {
    src: "/videos/reel-3.mp4",
    poster: "/videos/posters/reel-3.jpg",
    title: "Unboxed",
    collection: "Cresc",
    collectionSlug: "cresc",
    seconds: 22,
  },
  {
    src: "/videos/reel-4.mp4",
    poster: "/videos/posters/reel-4.jpg",
    title: "In blue",
    collection: "Cresc",
    collectionSlug: "cresc",
    seconds: 20,
  },
  {
    src: "/videos/reel-5.mp4",
    poster: "/videos/posters/reel-5.jpg",
    title: "In gold",
    collection: "Cresc",
    collectionSlug: "cresc",
    seconds: 24,
  },
  {
    src: "/videos/reel-6.mp4",
    poster: "/videos/posters/reel-6.jpg",
    title: "Unboxed",
    collection: "Echelon",
    collectionSlug: "echelon",
    seconds: 23,
  },
];
