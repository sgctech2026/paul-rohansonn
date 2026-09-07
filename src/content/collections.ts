/**
 * Temporary replacement copy for the collection pages
 * ("/collection" and "/collection/:slug").
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type CollectionDetailCopy = {
  heroBody: string;
  heroImageLabel: string;
  storyBody: string;
  storyImageLabel: string;
  details: { title: string; body: string; imageLabel: string }[];
};

export type CollectionsContent = {
  index: {
    heading: "The collections",
    body: "Three families, each built from a single idea and executed three ways.",
    tiles: {
      oda: {
        description: "Samurai discipline, drawn as a watch.",
        imageLabel: shot("ODA — The Last Samurai"),
      },
      echelon: {
        description: "Made for people who keep pushing further.",
        imageLabel: shot("Echelon"),
      },
      cresc: {
        description: "Precision, purpose and determination.",
        imageLabel: shot("Cresc"),
      },
    },
  },
  detail: {
    featured: { label: string; body: string; cta: string; imageLabel: string };
    grid: { heading: string };
    story: { heading: string };
    details: { heading: string };
    related: { heading: string };
    cta: { heading: string; button: string };
    notFound: { heading: string; body: string; button: string };
    bySlug: Record<string, CollectionDetailCopy>;
  };
};

const shot = (name: string) =>
  `${name} — hero watch three-quarter, dark ground, single key light, consistent framing across all four tiles`;

export const COLLECTIONS_CONTENT: CollectionsContent = {
  index: {
    heading: "The collections",
    body: "Four families, each built from a single idea and executed three ways.",
    tiles: {
      "apex-series": {
        description: "Clean geometry built around a single, deliberate line.",
        imageLabel: shot("Apex Series"),
      },
      "velocity-series": {
        description: "Motion made legible on the dial.",
        imageLabel: shot("Velocity Series"),
      },
      "racing-chronograph": {
        description: "Timing instruments shaped by the circuit.",
        imageLabel: shot("Racing Chronograph"),
      },
      "skeleton-series": {
        description: "The movement, left in full view.",
        imageLabel: shot("Skeleton Series"),
      },
    },
  },
  detail: {
    featured: {
      label: "Featured",
      body: "The reference that defines the family.",
      cta: "View watch",
      imageLabel: "Featured — three-quarter hero, 30° left, hard key light",
    },
    grid: { heading: "The collection" },
    story: { heading: "The idea" },
    details: { heading: "Design details" },
    related: { heading: "Other collections" },
    cta: { heading: "Find your timepiece", button: "Shop all watches" },
    notFound: {
      heading: "Collection not found",
      body: "This collection is no longer listed or the link is incorrect.",
      button: "View all collections",
    },
    bySlug: {
      oda: {
        heroBody: "Three references shaped by the warrior's path.",
        heroImageLabel: "ODA — hero, wide crop, watch small in frame, negative space left of centre",
        storyBody:
          "ODA is built on samurai discipline. Every part is held to the same standard: precision in the making, resilience in the wearing, mastery as the point of the whole exercise.",
        storyImageLabel: "ODA — story, environmental shot, watch on a work surface, tools out of focus",
        details: [
          {
            title: "Dial",
            body: "Rose gold markers set against a quiet dial.",
            imageLabel: "Detail 01 — extreme macro, single element filling the frame",
          },
          {
            title: "Movement",
            body: "Japanese automatic mechanical, visible through the caseback.",
            imageLabel: "Detail 02 — extreme macro, single element filling the frame",
          },
          {
            title: "Strap",
            body: "Premium leather, stitched to sit flat on the wrist.",
            imageLabel: "Detail 03 — extreme macro, single element filling the frame",
          },
        ],
      },
      echelon: {
        heroBody: "Built for visionaries.",
        heroImageLabel: "Echelon — hero, wide crop, watch small in frame, negative space left of centre",
        storyBody:
          "Echelon is made for people who are not finished yet. Every tick is a reminder to push further.",
        storyImageLabel: "Echelon — story, environmental shot, watch on a work surface, tools out of focus",
        details: [
          {
            title: "Dial",
            body: "Three readings: silver, sapphire blue and gold.",
            imageLabel: "Detail 01 — extreme macro, single element filling the frame",
          },
          {
            title: "Movement",
            body: "Japanese automatic mechanical, wound by the wrist.",
            imageLabel: "Detail 02 — extreme macro, single element filling the frame",
          },
          {
            title: "Crystal",
            body: "Sapphire, flat and clear at an angle.",
            imageLabel: "Detail 03 — extreme macro, single element filling the frame",
          },
        ],
      },
      cresc: {
        heroBody: "Precision, purpose and determination.",
        heroImageLabel: "Cresc — hero, wide crop, watch small in frame, negative space left of centre",
        storyBody:
          "Cresc is drawn around three ideas held together: precision in how it is made, purpose in how it is worn, determination in why it exists. Hyde, Liszt and Ross each take that in their own direction.",
        storyImageLabel: "Cresc — story, environmental shot, watch on a work surface, tools out of focus",
        details: [
          {
            title: "Dial",
            body: "Rose gold markers and hands across all three references.",
            imageLabel: "Detail 01 — extreme macro, single element filling the frame",
          },
          {
            title: "Case",
            body: "Silver, blue and gold, with the same profile throughout.",
            imageLabel: "Detail 02 — extreme macro, single element filling the frame",
          },
          {
            title: "Strap",
            body: "Premium leather, finished by hand.",
            imageLabel: "Detail 03 — extreme macro, single element filling the frame",
          },
        ],
      },
    },
  },
};
