/**
 * Temporary replacement copy for the about page ("/about").
 * Meant to be swapped later — no strings are hardcoded in the JSX.
 */

export type AboutContent = {
  intro: { heading: string; body: string };
  fullBleed: { imageLabel: string };
  philosophy: { heading: string; body: string; imageLabel: string };
  principles: { heading: string; items: { number: string; title: string; body: string }[] };
  craft: {
    heading: string;
    intro: string;
    items: { title: string; body: string; imageLabel: string }[];
  };
  identity: {
    heading: string;
    logos: string[];
    typography: { label: string; specimen: string }[];
    palette: string[];
  };
  cta: { heading: string; body: string; button: string };
};

export const ABOUT: AboutContent = {
  intro: {
    heading: "Built with intent",
    body: "Wear your ambition. Own your time. Define your legacy. Paul Rohanson makes mechanical watches for people who care how something is made. Every reference starts as a set of constraints — a case size, a movement, a way it should sit on the wrist — and nothing is added that does not serve them.",
  },
  fullBleed: {
    imageLabel: "Atelier — wide interior, benches in a row, low ambient light, no people",
  },
  philosophy: {
    heading: "Restraint as a method",
    body: "A watch is easy to make louder and difficult to make quieter. We work by removal — taking out what does not earn its place until only the structure remains. What is left has to hold up under close inspection, because that is how a watch is actually seen.",
    imageLabel: "Philosophy — hands at a bench, macro on the tool, face out of frame",
  },
  principles: {
    heading: "How we design",
    items: [
      {
        number: "01",
        title: "Legibility first",
        body: "If it cannot be read at a glance, it does not ship.",
      },
      {
        number: "02",
        title: "Proportion over size",
        body: "The case is drawn to the wrist, not to the spec sheet.",
      },
      {
        number: "03",
        title: "Finish where it counts",
        body: "Surfaces are treated by how they catch light, not by where they are seen.",
      },
      {
        number: "04",
        title: "Serviceable by design",
        body: "Built so it can be opened, serviced, and worn for decades.",
      },
    ],
  },
  craft: {
    heading: "Made in stages",
    intro: "Precision is built step by step, from assembly to regulation.",
    items: [
      {
        title: "Assembly",
        body: "Movements are cased by hand, one at a time.",
        imageLabel: "Assembly — tweezers placing a component, macro, shallow depth of field",
      },
      {
        title: "Finishing",
        body: "Each surface is worked to a specified texture before it is fitted.",
        imageLabel: "Finishing — brushed surface under raking light, extreme close crop",
      },
      {
        title: "Regulation",
        body: "Every watch is timed and adjusted before it leaves.",
        imageLabel: "Regulation — watch on a timing machine, screen out of focus behind",
      },
    ],
  },
  identity: {
    heading: "The mark",
    logos: ["Monogram", "Wordmark", "Lockup"],
    typography: [
      { label: "Display", specimen: "Built to outlast the moment" },
      { label: "Body", specimen: "Mechanical watches, made to be worn every day." },
      { label: "Caption", specimen: "Reference PR-A01 — steel, 38mm" },
    ],
    palette: ["Obsidian", "Rich Black", "Graphite", "Gunmetal", "Silver", "Platinum"],
  },
  cta: {
    heading: "Where it came from",
    body: "The design language did not start in a watch workshop.",
    button: "Explore our heritage",
  },
};
