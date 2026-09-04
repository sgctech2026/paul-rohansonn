import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { WireHeading, WireImage, WireLabel, WireSection, WireText } from "@/components/wire";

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

const DISPLAY_XL = "[&>div]:h-14 lg:[&>div]:h-16";
const DISPLAY_L = "[&>div]:h-12 lg:[&>div]:h-14";
const H1 = "[&>div]:h-9 lg:[&>div]:h-11";
const H3 = "[&>div]:h-6 lg:[&>div]:h-8";
const BODY_L = "[&>div]:h-4";

const TIMELINE = [
  { year: "1971", image: true },
  { year: "1984", image: false },
  { year: "1996", image: true },
  { year: "2005", image: false },
  { year: "2016", image: true },
  { year: "2024", image: false },
];

const ERAS = ["1970s", "1980s", "1990s", "2010s", "2020s"];
const DETAILS = ["Bezel", "Crown", "Lug", "Dial"];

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
        <h2 className="text-h2">Design evolution</h2>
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
        {ERAS.map((era, i) => (
          <div key={era} className="w-[280px] shrink-0 snap-start lg:w-[400px]">
            <WireImage ratio="4:5" label={`Era 0${i + 1}`} />
            <p className="mt-4 text-caption text-silver">{era}</p>
            <WireText lines={2} className="mt-3" />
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
          <WireImage ratio="21:9" label="Heritage — archive photograph" className="h-full" />
          <div className="absolute bottom-10 left-10 right-10 max-w-[600px]">
            <WireHeading lines={2} width="50%" className={DISPLAY_XL} />
            <WireText lines={2} className="mt-6" />
          </div>
        </div>
      </section>

      <WireSection id="heritage-origin" label="02 Origin">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <WireImage ratio="4:5" label="Origin — founder's bench" />
          <div>
            <p className="text-h3 !text-ash">1971</p>
            <WireHeading lines={2} className={`${H1} mt-6`} />
            <WireText lines={5} className="mt-8" />
          </div>
        </div>
      </WireSection>

      <section aria-label="03 Motorsport inspiration" className="bg-rich-black py-32">
        <div className="pr-shell">
          <WireLabel className="mb-6">03 Motorsport inspiration</WireLabel>
          <div className="mx-auto w-full lg:w-10/12">
            <WireImage ratio="16:9" label="Motorsport — circuit archive" />
            <div className="mt-12 flex flex-col items-center text-center">
              <WireHeading lines={2} width="45%" className={`${H1} w-full [&>div]:mx-auto`} />
              <WireText lines={3} className="mt-6 w-full max-w-[60ch] [&>div]:mx-auto" />
            </div>
          </div>
        </div>
      </section>

      <WireSection id="heritage-timeline" label="04 Timeline">
        <h2 className="text-h2">Timeline</h2>
        <div className="relative mt-12">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[5px] top-0 w-px bg-gunmetal lg:left-1/2 lg:-translate-x-1/2"
          />
          <ol className="space-y-12">
            {TIMELINE.map((node, i) => {
              const filled = i === 0 || i === TIMELINE.length - 1;
              const rightSide = i % 2 === 1;
              return (
                <li key={node.year} className="relative pl-10 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-2 h-3 w-3 rounded-full border border-gunmetal lg:left-1/2 lg:-translate-x-1/2 ${
                      filled ? "bg-electric-purple" : "bg-obsidian"
                    }`}
                  />
                  <div className={rightSide ? "lg:col-start-2 lg:pl-12" : "lg:col-start-1 lg:pr-12 lg:text-left"}>
                    <p className="text-h3">{node.year}</p>
                    <WireHeading lines={1} width="70%" className={`${BODY_L} mt-4`} />
                    <WireText lines={3} className="mt-4" />
                    {node.image ? (
                      <div className="mt-6">
                        <WireImage ratio="3:2" label={`Timeline — ${node.year}`} />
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

      <WireSection id="heritage-engineering" label="06 Engineering">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <WireImage ratio="3:2" label="Engineering — movement schematic" />
          </div>
          <div className="lg:col-span-6">
            <WireHeading lines={2} className={H1} />
            <WireText lines={4} className="mt-8" />
            <div className="mt-10 border-t border-hairline">
              {[0, 1, 2].map((i) => (
                <div key={i} className="border-b border-hairline py-6">
                  <WireHeading lines={1} width="40%" className={H3} />
                  <WireText lines={1} className="mt-3" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </WireSection>

      <WireSection id="heritage-signature" label="07 Signature elements">
        <h2 className="text-h2">Signature elements</h2>
        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {DETAILS.map((d) => (
            <div key={d}>
              <WireImage ratio="1:1" label={`Detail — ${d.toLowerCase()}`} />
              <p className="mt-4 text-body text-pure-white">{d}</p>
              <WireText lines={2} className="mt-3" />
            </div>
          ))}
        </div>
      </WireSection>

      <section aria-label="08 Future vision" className="bg-rich-black">
        <div className="pr-shell py-24 lg:py-40">
          <div className="flex flex-col items-center text-center">
            <WireLabel className="mb-6">08 Future vision</WireLabel>
            <WireHeading lines={2} width="50%" className={`${DISPLAY_L} w-full [&>div]:mx-auto`} />
            <WireText lines={3} className="mt-8 w-full max-w-[60ch] [&>div]:mx-auto" />
            <Link to="/collection" className="pr-btn pr-btn-primary mt-10">
              View the collections
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
