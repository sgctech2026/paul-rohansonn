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
    heading: string;
    body: string;
    tiles: Record<string, { description: string; imageLabel: string }>;
  };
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
      "apex-series": {
        heroBody: "Three references, one geometry, resolved at three sizes.",
        heroImageLabel: "Apex Series — hero, wide crop, watch small in frame, negative space left of centre",
        storyBody:
          "The brief was a single line running from lug to lug, uninterrupted. Everything else on the case was drawn to keep out of its way.",
        storyImageLabel:
          "Apex Series — story, environmental shot, watch on a work surface, tools out of focus",
        details: [
          {
            title: "Dial",
            body: "Flat, matte, and cleared of everything but hands and markers.",
            imageLabel: "Detail 01 — extreme macro, single element filling the frame",
          },
          {
            title: "Case",
            body: "One profile drawn once, then scaled across three sizes.",
            imageLabel: "Detail 02 — extreme macro, single element filling the frame",
          },
          {
            title: "Finish",
            body: "Brushed flanks against a polished bevel to hold the line.",
            imageLabel: "Detail 03 — extreme macro, single element filling the frame",
          },
        ],
      },
      "velocity-series": {
        heroBody: "Chronographs laid out to be read while moving.",
        heroImageLabel: "Velocity Series — hero, wide crop, watch small in frame, negative space left of centre",
        storyBody:
          "The dial was laid out backwards, starting from what needs to be read first and working outward until nothing was left to remove.",
        storyImageLabel:
          "Velocity Series — story, environmental shot, watch on a work surface, tools out of focus",
        details: [
          {
            title: "Dial",
            body: "A running scale placed where the eye lands first.",
            imageLabel: "Detail 01 — extreme macro, single element filling the frame",
          },
          {
            title: "Case",
            body: "Short lugs and a low profile so it stays put at speed.",
            imageLabel: "Detail 02 — extreme macro, single element filling the frame",
          },
          {
            title: "Finish",
            body: "Bead-blasted surfaces that kill glare under hard light.",
            imageLabel: "Detail 03 — extreme macro, single element filling the frame",
          },
        ],
      },
      "racing-chronograph": {
        heroBody: "Timing instruments, built to the discipline they came from.",
        heroImageLabel:
          "Racing Chronograph — hero, wide crop, watch small in frame, negative space left of centre",
        storyBody:
          "Built to the constraints of a timing instrument — two registers, a legible scale, and a pusher action you can feel through a glove.",
        storyImageLabel:
          "Racing Chronograph — story, environmental shot, watch on a work surface, tools out of focus",
        details: [
          {
            title: "Dial",
            body: "Two registers only, set on a contrasting track.",
            imageLabel: "Detail 01 — extreme macro, single element filling the frame",
          },
          {
            title: "Case",
            body: "Pushers sized to be worked without looking down.",
            imageLabel: "Detail 02 — extreme macro, single element filling the frame",
          },
          {
            title: "Finish",
            body: "Matte top surfaces, polished edges to mark the geometry.",
            imageLabel: "Detail 03 — extreme macro, single element filling the frame",
          },
        ],
      },
      "skeleton-series": {
        heroBody: "The movement is the dial.",
        heroImageLabel:
          "Skeleton Series — hero, wide crop, watch small in frame, negative space left of centre",
        storyBody:
          "Once the movement is visible, the finishing has nowhere to hide. The bridges were redrawn to be looked at.",
        storyImageLabel:
          "Skeleton Series — story, environmental shot, watch on a work surface, tools out of focus",
        details: [
          {
            title: "Dial",
            body: "Openworked to the bridges, with markers carried on a ring.",
            imageLabel: "Detail 01 — extreme macro, single element filling the frame",
          },
          {
            title: "Case",
            body: "Sapphire front and back so the calibre reads from either side.",
            imageLabel: "Detail 02 — extreme macro, single element filling the frame",
          },
          {
            title: "Finish",
            body: "Every bridge edge chamfered by hand and left visible.",
            imageLabel: "Detail 03 — extreme macro, single element filling the frame",
          },
        ],
      },
    },
  },
};
