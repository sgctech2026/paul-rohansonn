import { createFileRoute, Link } from "@tanstack/react-router";
import { WireHeading, WireImage, WireLabel, WireSection, WireText } from "@/components/wire";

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

const DISPLAY_L = "[&>div]:h-12 lg:[&>div]:h-14";
const H1 = "[&>div]:h-9 lg:[&>div]:h-11";
const H2 = "[&>div]:h-8 lg:[&>div]:h-10";
const H3 = "[&>div]:h-6 lg:[&>div]:h-8";
const BODY_L = "[&>div]:h-4";

const PRINCIPLES = ["01", "02", "03", "04"];
const SWATCHES = [
  { name: "Obsidian", className: "bg-obsidian" },
  { name: "Rich black", className: "bg-rich-black" },
  { name: "Graphite", className: "bg-graphite" },
  { name: "Gunmetal", className: "bg-gunmetal" },
  { name: "Silver", className: "bg-silver" },
  { name: "Platinum", className: "bg-platinum" },
];

function Page() {
  return (
    <>
      <WireSection id="about-intro" label="01 Brand introduction" className="pt-24 lg:pt-[200px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <WireHeading lines={3} width="60%" className={DISPLAY_L} />
          </div>
          <div className="lg:col-span-9 lg:col-start-4">
            <WireText lines={4} />
          </div>
        </div>
      </WireSection>

      <section aria-label="02 Full-bleed image" className="w-full">
        <div className="pr-shell">
          <WireLabel className="mb-6">02 Full-bleed image</WireLabel>
        </div>
        <WireImage ratio="21:9" label="Atelier — workshop interior" />
      </section>

      <WireSection id="about-philosophy" label="03 Philosophy">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <WireHeading lines={2} className={H1} />
            <WireText lines={5} className="mt-8" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:mt-24">
            <WireImage ratio="4:5" label="Philosophy — hand finishing" />
          </div>
        </div>
      </WireSection>

      <WireSection id="about-principles" label="04 Design principles">
        <div className="border-t border-hairline">
          {PRINCIPLES.map((n) => (
            <div key={n} className="grid grid-cols-1 gap-4 border-b border-hairline py-10 lg:grid-cols-12 lg:gap-8">
              <div className="flex items-baseline gap-4 lg:col-span-2 lg:block">
                <span className="text-h3 !text-ash">{n}</span>
                <div className="flex-1 lg:hidden">
                  <WireHeading lines={1} width="80%" className={H3} />
                </div>
              </div>
              <div className="hidden lg:col-span-3 lg:block">
                <WireHeading lines={1} width="90%" className={H3} />
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <WireText lines={2} />
              </div>
            </div>
          ))}
        </div>
      </WireSection>

      <WireSection id="about-craft" label="05 Craftsmanship">
        <h2 className="text-h2">Craftsmanship</h2>
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {["01", "02", "03"].map((n) => (
            <div key={n}>
              <WireImage ratio="3:2" label={`Craft stage ${n}`} />
              <WireHeading lines={1} width="60%" className={`${H3} mt-6`} />
              <WireText lines={3} className="mt-4" />
            </div>
          ))}
        </div>
      </WireSection>

      <WireSection id="about-identity" label="06 Brand identity">
        <h2 className="text-h2">Brand identity</h2>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {[
            { caption: "Monogram", ratio: "1:1" as const },
            { caption: "Wordmark", ratio: "3:2" as const },
            { caption: "Lockup", ratio: "3:2" as const },
          ].map((l) => (
            <div key={l.caption}>
              <WireImage ratio={l.ratio} label={l.caption} />
              <p className="mt-3 text-caption text-ash">{l.caption}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-hairline pt-12 lg:grid-cols-2">
          <WireHeading lines={1} width="30%" className={DISPLAY_L} />
          <div className="space-y-6">
            {["Display", "Body", "Caption"].map((row) => (
              <div key={row} className="flex items-center gap-6">
                <span className="w-24 shrink-0 text-caption text-silver">{row}</span>
                <div className="flex-1">
                  <WireText lines={1} className={BODY_L} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-hairline pt-12">
          <div className="flex flex-wrap gap-6">
            {SWATCHES.map((s) => (
              <div key={s.name} className="w-16">
                <div className={`h-16 w-16 border border-gunmetal ${s.className}`} aria-label={s.name} role="img" />
                <WireText lines={1} width="80%" className="mt-3" />
              </div>
            ))}
          </div>
        </div>
      </WireSection>

      <section aria-label="07 CTA" className="border-t border-hairline">
        <div className="pr-shell py-24 lg:py-40">
          <div className="pr-container flex flex-col items-center text-center">
            <WireLabel className="mb-6">07 CTA</WireLabel>
            <WireHeading lines={1} width="40%" className={`${H2} w-full items-center [&>div]:mx-auto`} />
            <div className="mt-6 flex w-full justify-center">
              <WireText lines={2} className="w-full max-w-[520px] [&>div]:mx-auto" />
            </div>
            <Link to="/heritage" className="pr-btn pr-btn-primary mt-10">
              Explore our heritage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
