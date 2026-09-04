/**
 * Temporary replacement copy for the heritage page ("/heritage").
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type HeritageContent = {
  hero: { heading: string; body: string; imageLabel: string };
  origin: { marker: string; heading: string; body: string; imageLabel: string };
  motorsport: { heading: string; body: string; imageLabel: string };
  timeline: {
    heading: string;
    items: { stage: string; title: string; body: string; imageLabel?: string }[];
  };
  evolution: { heading: string; items: { phase: string; body: string; imageLabel: string }[] };
  engineering: {
    heading: string;
    body: string;
    imageLabel: string;
    stats: { title: string; body: string }[];
  };
  signature: {
    heading: string;
    items: { caption: string; body: string; imageLabel: string }[];
  };
  future: { heading: string; body: string; button: string };
};

export const HERITAGE: HeritageContent = {
  hero: {
    heading: "Rooted in performance",
    body: "An approach borrowed from machines built to be measured.",
    imageLabel: "Heritage hero — archival garage scene, high contrast monochrome, motion blur at the edges",
  },
  origin: {
    marker: "The beginning",
    heading: "A question of instruments",
    body: "The reference points were never other watches. They were instruments — gauges read at speed, dials designed to be understood in a fraction of a second, housings built to survive vibration and heat. That standard set the brief.",
    imageLabel: "Origin — dashboard gauge cluster, macro, needle sweep, dark cabin",
  },
  motorsport: {
    heading: "Measured at speed",
    body: "Motorsport treats time as an instrument rather than a decoration. Split seconds, elapsed intervals, and rate of change — read once, without hesitation. That is the discipline the dials are drawn from.",
    imageLabel: "Motorsport — pit lane at dusk, long exposure, no visible branding or liveries",
  },
  timeline: {
    heading: "The progression",
    items: [
      {
        stage: "Stage one",
        title: "First drawings",
        body: "A case profile worked out before any movement was chosen.",
        imageLabel: "Stage one — technical sketch on paper, overhead, single light source",
      },
      {
        stage: "Stage two",
        title: "First calibre",
        body: "The movement selected, and the dial redrawn around it.",
      },
      {
        stage: "Stage three",
        title: "First case",
        body: "Machined, revised, and machined again.",
        imageLabel: "Stage three — machined case blank, unfinished metal, macro",
      },
      {
        stage: "Stage four",
        title: "First series",
        body: "A small run, assembled to test the process.",
      },
      {
        stage: "Stage five",
        title: "The collections",
        body: "Four families, each built from a single idea.",
        imageLabel: "Stage five — four watches laid in a row, overhead, even light",
      },
      {
        stage: "Stage six",
        title: "Now",
        body: "Refining what is already there rather than adding to it.",
      },
    ],
  },
  evolution: {
    heading: "How the language changed",
    items: [
      {
        phase: "Phase 01",
        body: "A single case shape, tested in three sizes.",
        imageLabel:
          "Phase 01 — single watch, front-on, consistent framing and light across all five so the progression reads",
      },
      {
        phase: "Phase 02",
        body: "The dial stripped back to hands and markers.",
        imageLabel:
          "Phase 02 — single watch, front-on, consistent framing and light across all five so the progression reads",
      },
      {
        phase: "Phase 03",
        body: "The chronograph layout resolved into two registers.",
        imageLabel:
          "Phase 03 — single watch, front-on, consistent framing and light across all five so the progression reads",
      },
      {
        phase: "Phase 04",
        body: "Materials widened to titanium, carbon, and ceramic.",
        imageLabel:
          "Phase 04 — single watch, front-on, consistent framing and light across all five so the progression reads",
      },
      {
        phase: "Phase 05",
        body: "The movement brought forward and left visible.",
        imageLabel:
          "Phase 05 — single watch, front-on, consistent framing and light across all five so the progression reads",
      },
    ],
  },
  engineering: {
    heading: "Engineered, not styled",
    body: "Every dimension on the case is a decision that was argued over. Lug length determines how it sits. Case thickness determines whether it fits under a cuff. Crystal curvature determines what you see at an angle. None of it is incidental.",
    imageLabel: "Engineering — exploded technical schematic, white line art on dark ground",
    stats: [
      { title: "Case geometry", body: "Drawn to the wrist before it is drawn to the eye." },
      { title: "Water resistance", body: "Sealed and tested as a system, not a rating on paper." },
      { title: "Serviceability", body: "Standard fittings, so it can be opened decades from now." },
    ],
  },
  signature: {
    heading: "What stays the same",
    items: [
      {
        caption: "Bezel",
        body: "A flat, narrow profile that keeps the dial dominant.",
        imageLabel: "Bezel — profile macro, raking light along the edge",
      },
      {
        caption: "Crown",
        body: "Recessed into the case flank rather than sitting proud.",
        imageLabel: "Crown — side-on macro, knurling and case flank in frame",
      },
      {
        caption: "Lug",
        body: "A single continuous curve from case to strap.",
        imageLabel: "Lug — three-quarter macro, curve catching a single highlight",
      },
      {
        caption: "Dial",
        body: "Applied markers, no printed text below the centre line.",
        imageLabel: "Dial — overhead macro, applied marker and hand tip",
      },
    ],
  },
  future: {
    heading: "What comes next",
    body: "Fewer references, made better. The direction is not expansion — it is refinement of what already exists.",
    button: "View the collections",
  },
};
