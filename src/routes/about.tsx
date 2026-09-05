import { createFileRoute, Link } from "@tanstack/react-router";
import { WireHeading, WireImage, WireLabel, WireSection, WireText } from "@/components/wire";
import { ABOUT } from "@/content/about";
import { TEMP, landscapeAt } from "@/data/temp-images";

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

const SWATCH_CLASS: Record<string, string> = {
  Obsidian: "bg-obsidian",
  "Rich Black": "bg-rich-black",
  Graphite: "bg-graphite",
  Gunmetal: "bg-gunmetal",
  Silver: "bg-silver",
  Platinum: "bg-platinum",
};

function Page() {
  return (
    <>
      <WireSection id="about-intro" label="01 Brand introduction" className="pt-24 lg:pt-[200px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <h1 className="text-display-l pr-heading lg:text-display-xl">{ABOUT.intro.heading}</h1>
          </div>
          <div className="lg:col-span-9 lg:col-start-4">
            <p className="text-body-l text-silver">{ABOUT.intro.body}</p>
          </div>
        </div>
      </WireSection>

      <section aria-label="02 Full-bleed image" className="w-full">
        <div className="pr-shell">
          <WireLabel className="mb-6">02 Full-bleed image</WireLabel>
        </div>
        <WireImage ratio="21:9" label={ABOUT.fullBleed.imageLabel} src={TEMP.heroBg} />
      </section>

      <WireSection id="about-philosophy" label="03 Philosophy" className="pr-surface-rich">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h1 pr-heading">{ABOUT.philosophy.heading}</h2>
            <p className="text-body-l mt-8 text-silver">{ABOUT.philosophy.body}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:mt-24">
            <WireImage ratio="4:5" label={ABOUT.philosophy.imageLabel} src={TEMP.portrait2} />
          </div>
        </div>
      </WireSection>

      <WireSection id="about-principles" label="04 Design principles">
        <h2 className="text-h2 pr-heading mb-12">{ABOUT.principles.heading}</h2>
        <div className="border-t border-hairline">
          {ABOUT.principles.items.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-1 gap-4 border-b border-hairline py-10 lg:grid-cols-12 lg:gap-8"
            >
              <div className="flex items-baseline gap-4 lg:col-span-2 lg:block">
                <span className="text-h3 !text-ash">{item.number}</span>
                <h3 className="text-h3 flex-1 lg:hidden">{item.title}</h3>
              </div>
              <div className="hidden lg:col-span-3 lg:block">
                <h3 className="text-h3">{item.title}</h3>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="text-body-l text-silver">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </WireSection>

      <WireSection id="about-craft" label="05 Craftsmanship" className="pr-surface-rich">
        <h2 className="text-h2 pr-heading">{ABOUT.craft.heading}</h2>
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {ABOUT.craft.items.map((item) => (
            <div key={item.title}>
              <WireImage
                ratio="3:2"
                label={item.imageLabel}
                src={landscapeAt(ABOUT.craft.items.indexOf(item))}
              />
              <h3 className="text-h3 mt-6">{item.title}</h3>
              <p className="text-body mt-4 text-silver">{item.body}</p>
            </div>
          ))}
        </div>
      </WireSection>

      <WireSection id="about-identity" label="06 Brand identity">
        <h2 className="text-h2 pr-heading">{ABOUT.identity.heading}</h2>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 sm:grid-cols-3">
          {ABOUT.identity.logos.map((caption) => (
            <div key={caption} className="flex flex-col">
              <WireImage ratio="3:2" label={caption} />
              <p className="mt-3 text-caption text-ash">{caption}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 border-t border-hairline pt-12 lg:grid-cols-2">
          <div>
            <WireHeading lines={1} width="30%" className="[&>div]:h-14" />
          </div>
          <div className="space-y-6">
            {ABOUT.identity.typography.map((row) => (
              <div key={row.label} className="flex items-center gap-6">
                <span className="w-24 shrink-0 text-caption text-silver">{row.label}</span>
                <div className="flex-1">
                  <p className="text-body text-platinum">{row.specimen}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-hairline pt-12">
          <div className="flex flex-wrap gap-6">
            {ABOUT.identity.palette.map((name) => (
              <div key={name} className="w-16">
                <div
                  className={`h-16 w-16 border border-gunmetal ${SWATCH_CLASS[name] ?? ""}`}
                  aria-label={name}
                  role="img"
                />
                <p className="mt-3 text-caption text-ash">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </WireSection>

      <section aria-label="07 CTA" className="pr-surface-wash border-t border-hairline">
        <div className="pr-shell py-24 lg:py-40">
          <div className="pr-container flex flex-col items-center text-center">
            <WireLabel className="mb-6">07 CTA</WireLabel>
            <h2 className="text-h2 pr-heading">{ABOUT.cta.heading}</h2>
            <p className="text-body-l mt-6 max-w-[520px] text-silver">{ABOUT.cta.body}</p>
            <Link to="/heritage" className="pr-btn pr-btn-primary mt-10">
              {ABOUT.cta.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
