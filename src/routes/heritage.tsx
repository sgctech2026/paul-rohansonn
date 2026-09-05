import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { WireImage, WireLabel, WireSection } from "@/components/wire";
import { HERITAGE } from "@/content/heritage";
import { TEMP, portraitAt, landscapeAt } from "@/data/temp-images";

export const Route = createFileRoute("/heritage")({
  head: () => ({
    meta: [
      { title: "Heritage — Paul Rohanson" },
      { name: "description", content: "The heritage and craft of Paul Rohanson." },
      { property: "og:title", content: "Heritage — Paul Rohanson" },
      { property: "og:description", content: "The heritage and craft of Paul Rohanson." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Rail() {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }

  function scrollBy(dir: number) {
    ref.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-h2 pr-heading">{HERITAGE.evolution.heading}</h2>
        <div className="flex gap-3">
          <button
            type="button"
            aria-label="Scroll eras left"
            disabled={atStart}
            onClick={() => scrollBy(-1)}
            className={`flex h-8 w-8 items-center justify-center rounded-full border border-gunmetal ${
              atStart ? "text-ash" : "text-silver hover:border-electric-purple"
            }`}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Scroll eras right"
            disabled={atEnd}
            onClick={() => scrollBy(1)}
            className={`flex h-8 w-8 items-center justify-center rounded-full border border-gunmetal ${
              atEnd ? "text-ash" : "text-silver hover:border-electric-purple"
            }`}
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={ref}
        onScroll={onScroll}
        tabIndex={0}
        role="group"
        aria-label="Design evolution eras"
        className="mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto pb-4"
      >
        {HERITAGE.evolution.items.map((era, index) => (
          <div key={era.phase} className="w-[280px] shrink-0 snap-start lg:w-[400px]">
            <WireImage ratio="4:5" label={era.imageLabel} src={portraitAt(index)} />
            <p className="mt-4 text-caption text-silver">{era.phase}</p>
            <p className="text-body mt-3 text-silver">{era.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Page() {
  return (
    <>
      <section aria-label="01 Hero" className="relative">
        <div className="pr-shell">
          <WireLabel className="pt-8">01 Hero</WireLabel>
        </div>
        <div className="relative mt-6 h-[60vh] w-full overflow-hidden lg:h-[80vh]">
          <WireImage ratio="21:9" label={HERITAGE.hero.imageLabel} src={TEMP.heroBg} className="h-full" />
          <div className="absolute bottom-10 left-10 right-10 max-w-[600px]">
            <h1 className="text-display-l pr-heading lg:text-display-xl">{HERITAGE.hero.heading}</h1>
            <p className="text-body-l mt-6 text-silver">{HERITAGE.hero.body}</p>
          </div>
        </div>
      </section>

      <WireSection id="heritage-origin" label="02 Origin">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <WireImage ratio="4:5" label={HERITAGE.origin.imageLabel} src={TEMP.portrait1} />
          <div>
            <p className="text-h3 !text-ash">{HERITAGE.origin.marker}</p>
            <h2 className="text-h1 pr-heading mt-6">{HERITAGE.origin.heading}</h2>
            <p className="text-body-l mt-8 text-silver">{HERITAGE.origin.body}</p>
          </div>
        </div>
      </WireSection>

      <section aria-label="03 Motorsport inspiration" className="pr-surface-wash-strong py-32">
        <div className="pr-shell">
          <WireLabel className="mb-6">03 Motorsport inspiration</WireLabel>
          <div className="mx-auto w-full lg:w-10/12">
            <WireImage ratio="16:9" label={HERITAGE.motorsport.imageLabel} src={TEMP.landscapeSide} />
            <div className="mt-12 flex flex-col items-center text-center">
              <h2 className="text-h1 pr-heading">{HERITAGE.motorsport.heading}</h2>
              <p className="text-body-l mt-6 max-w-[60ch] text-silver">{HERITAGE.motorsport.body}</p>
            </div>
          </div>
        </div>
      </section>

      <WireSection id="heritage-timeline" label="04 Timeline" className="pr-surface-rich">
        <h2 className="text-h2 pr-heading">{HERITAGE.timeline.heading}</h2>
        <div className="relative mt-12">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[5px] top-0 w-px bg-gunmetal lg:left-1/2 lg:-translate-x-1/2"
          />
          <ol className="space-y-12">
            {HERITAGE.timeline.items.map((node, i) => {
              const filled = i === 0 || i === HERITAGE.timeline.items.length - 1;
              const rightSide = i % 2 === 1;
              return (
                <li key={node.stage} className="relative pl-10 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-2 h-3 w-3 rounded-full border border-gunmetal lg:left-1/2 lg:-translate-x-1/2 ${
                      filled ? "bg-electric-purple" : "bg-obsidian"
                    }`}
                  />
                  <div className={rightSide ? "lg:col-start-2 lg:pl-12" : "lg:col-start-1 lg:pr-12 lg:text-left"}>
                    <p className="text-h3">{node.stage}</p>
                    <h3 className="text-body-l mt-4 text-pure-white">{node.title}</h3>
                    <p className="text-body mt-4 text-silver">{node.body}</p>
                    {node.imageLabel ? (
                      <div className="mt-6">
                        <WireImage ratio="3:2" label={node.imageLabel} src={landscapeAt(i)} />
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </WireSection>

      <WireSection id="heritage-evolution" label="05 Design evolution">
        <Rail />
      </WireSection>

      <WireSection id="heritage-engineering" label="06 Engineering" className="pr-surface-rich">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <WireImage ratio="3:2" label={HERITAGE.engineering.imageLabel} src={TEMP.landscape2} />
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-h1 pr-heading">{HERITAGE.engineering.heading}</h2>
            <p className="text-body-l mt-8 text-silver">{HERITAGE.engineering.body}</p>
            <div className="mt-10 border-t border-hairline">
              {HERITAGE.engineering.stats.map((stat) => (
                <div key={stat.title} className="border-b border-hairline py-6">
                  <h3 className="text-h3">{stat.title}</h3>
                  <p className="text-body mt-3 text-silver">{stat.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </WireSection>

      <WireSection id="heritage-signature" label="07 Signature elements">
        <h2 className="text-h2 pr-heading">{HERITAGE.signature.heading}</h2>
        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {HERITAGE.signature.items.map((d) => (
            <div key={d.caption}>
              <WireImage ratio="1:1" label={d.imageLabel} src={portraitAt(HERITAGE.signature.items.indexOf(d))} />
              <p className="mt-4 text-body text-pure-white">{d.caption}</p>
              <p className="text-body mt-3 text-silver">{d.body}</p>
            </div>
          ))}
        </div>
      </WireSection>

      <section aria-label="08 Future vision" className="pr-surface-wash">
        <div className="pr-shell py-24 lg:py-40">
          <div className="flex flex-col items-center text-center">
            <WireLabel className="mb-6">08 Future vision</WireLabel>
            <h2 className="text-display-l pr-heading">{HERITAGE.future.heading}</h2>
            <p className="text-body-l mt-8 max-w-[60ch] text-silver">{HERITAGE.future.body}</p>
            <Link to="/collection" className="pr-btn pr-btn-primary mt-10">
              {HERITAGE.future.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
