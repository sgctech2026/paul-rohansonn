import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Gauge, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import { ABOUT } from "@/content/about";
import { IMG } from "@/data/images";
import { Eyebrow, LUXE_HEADING, Reveal } from "@/components/luxe";
import { AboutWordmarkHero } from "@/components/AboutWordmarkHero";
import { DEFAULT_TINT, tintVars } from "@/data/tints";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Paul Rohanson" },
      { name: "description", content: "The story behind Paul Rohanson watchmaking." },
      { property: "og:title", content: "About — Paul Rohanson" },
      { property: "og:description", content: "The story behind Paul Rohanson watchmaking." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const STAGE_ICONS: LucideIcon[] = [Wrench, Sparkles, Gauge];

/**
 * The intro copy opens with the brand's three-line motto. It is pulled out and
 * set large as its own statement; the rest stays as the intro paragraph.
 */
const SENTENCES = ABOUT.intro.body.split(/(?<=\.)\s+/);
const MOTTO = SENTENCES.slice(0, 3);
const INTRO_BODY = SENTENCES.slice(3).join(" ");

function Page() {
  return (
    // .pg-rhythm: one content width, one section rhythm and a divider between sections
    <div className="pg-rhythm">
      {/* 01 — Intro: the watch in front of a full-width "PAUL ROHANSON" (split hero: AboutSplitHero.tsx) */}
      <AboutWordmarkHero
        heading={ABOUT.intro.heading}
        body={INTRO_BODY}
        primary={{ label: "Shop watches", to: "/shop" }}
        secondary={{ label: ABOUT.cta.button, to: "/heritage" }}
      />

      {/* 02 — Motto: three lines, set large */}
      <section aria-label="Our motto" className="bg-obsidian py-16 lg:py-24">
        <Reveal className="pr-shell">
          <div className="pr-container">
            <Eyebrow label="The motto" />
            <p className="ab-motto mt-8">
              {MOTTO.map((line, i) => (
                <span key={line} data-accent={i === MOTTO.length - 1 ? "true" : undefined}>
                  {line}
                </span>
              ))}
            </p>
          </div>
        </Reveal>
      </section>

      {/* 03 — Presentation band (real photograph) with the philosophy over it */}
      <section aria-labelledby="about-philosophy" className="bg-obsidian">
        <div className="pr-shell">
          <Reveal>
            <div className="ab-band ab-band-tall">
              <img src={IMG.odaObsidian} alt="ODA Obsidian on dark stone" loading="lazy" />
              <div className="ab-band-copy">
                <Eyebrow n="01" label="Philosophy" />
                <h2
                  id="about-philosophy"
                  style={{ fontWeight: 800 }}
                  className={cn(LUXE_HEADING, "mt-4")}
                >
                  {ABOUT.philosophy.heading}
                </h2>
                <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.75] text-platinum/85">
                  {ABOUT.philosophy.body}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 — Principles: ruled columns, no boxes */}
      <section aria-labelledby="about-principles" className="bg-obsidian py-14 lg:py-28">
        <div className="pr-shell">
          <Reveal className="pr-container">
            <Eyebrow n="02" label="Four rules" />
            <h2
              id="about-principles"
              style={{ fontWeight: 800 }}
              className={cn(LUXE_HEADING, "mt-4")}
            >
              {ABOUT.principles.heading}
            </h2>
            <ol className="ab-rules ph-rail mt-10 grid grid-cols-4 gap-x-3 lg:mt-12 lg:gap-x-0">
              {ABOUT.principles.items.map((item) => (
                <li key={item.number} className="ab-rule">
                  <span aria-hidden="true" className="ab-rule-num">
                    {item.number}
                  </span>
                  <h3 className="mt-6 font-display text-[17px] font-700 uppercase tracking-[0.04em] text-pure-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[28ch] text-[14px] leading-[1.7] text-silver">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 05 — Made in stages */}
      <section
        aria-labelledby="about-craft"
        className="relative overflow-hidden bg-obsidian py-16 lg:py-24"
      >
        <div aria-hidden="true" className="cr-glow" />
        <div className="pr-shell relative">
          <Reveal>
            <div className="abs-card">
              {/* left: the heading and the three stages on a curved rail */}
              <div className="abs-copy">
                <Eyebrow n="03" label="At the bench" />
                <h2 id="about-craft" className="abs-title">
                  Made in <em>stages</em>
                </h2>
                <p className="abs-intro">{ABOUT.craft.intro}</p>
                <ol className="abs-steps">
                  <svg
                    aria-hidden="true"
                    className="abs-rail"
                    viewBox="0 0 40 200"
                    preserveAspectRatio="none"
                  >
                    <path d="M38 8 C 6 40, 6 160, 38 192" />
                  </svg>
                  {ABOUT.craft.items.map((item, i) => {
                    const Icon = STAGE_ICONS[i] ?? Wrench;
                    return (
                      <li key={item.title} className="abs-step">
                        <span aria-hidden="true" className="abs-node">
                          <Icon size={18} strokeWidth={1.5} />
                        </span>
                        <span>
                          <span className="abs-n">Stage {String(i + 1).padStart(2, "0")}</span>
                          <h3 className="abs-name">{item.title}</h3>
                          <span className="sr-only">{item.body}</span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
              {/* right: the watch, behind a thin gold arc */}
              <div className="abs-photo">
                <span aria-hidden="true" className="abs-arc" />
                <img src={IMG.echelonDusk} alt="Echelon Dusk" loading="lazy" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 06 — CTA */}
      <section aria-labelledby="about-cta" className="bg-obsidian pb-16 lg:pb-24">
        <div className="pr-shell">
          <Reveal>
            <div className="hb-frame abc-frame flex !min-h-[420px] flex-col items-center justify-center text-center">
              {/* no photograph: a tunnel of light rushing out of the word “Heritage” */}
              <div aria-hidden="true" className="abc-tunnel">
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} style={{ ["--i" as string]: i }} />
                ))}
              </div>
              {/* the word the banner leads to, set huge behind the heading */}
              <div aria-hidden="true" className="abc-word">
                <span>Heritage</span>
              </div>
              <div aria-hidden="true" className="abc-glow" />
              <p className="pv-ref justify-center" style={tintVars(DEFAULT_TINT)}>
                <span aria-hidden="true" className="pv-ref-rule" />
                Heritage
                <span aria-hidden="true" className="pv-ref-rule" />
              </p>
              <h2
                id="about-cta"
                className="pv-title mt-5 text-[36px] md:text-[56px]"
                style={tintVars(DEFAULT_TINT)}
              >
                <span data-accent="true">{ABOUT.cta.heading}</span>
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15px] text-platinum/80">{ABOUT.cta.body}</p>
              <Link to="/heritage" className="sr-btn pv-shine mt-8">
                {ABOUT.cta.button} <ChevronRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
