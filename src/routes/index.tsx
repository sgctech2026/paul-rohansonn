import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { WireHeading, WireImage, WireLabel, WireSection, WireText } from "@/components/wire";
import { FaqAccordionItem } from "@/components/FaqAccordion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paul Rohanson — Luxury Timepieces" },
      {
        name: "description",
        content: "Paul Rohanson luxury watches: collections, heritage and made-to-last timepieces.",
      },
      { property: "og:title", content: "Paul Rohanson — Luxury Timepieces" },
      {
        property: "og:description",
        content: "Paul Rohanson luxury watches: collections, heritage and made-to-last timepieces.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function FullBleedSection({
  id,
  label,
  children,
  className,
}: {
  id: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-label={label} className={cn("pr-section", className)}>
      <div className="pr-shell">
        <WireLabel className="mb-6">{label}</WireLabel>
      </div>
      {children}
    </section>
  );
}

const COLLECTIONS = [
  { name: "Apex Series", slug: "apex-series" },
  { name: "Velocity Series", slug: "velocity-series" },
  { name: "Racing Chronograph", slug: "racing-chronograph" },
  { name: "Skeleton Series", slug: "skeleton-series" },
];

const MATERIALS = [
  { label: "Material 01", caption: "Case" },
  { label: "Material 02", caption: "Crystal" },
  { label: "Material 03", caption: "Strap" },
  { label: "Material 04", caption: "Movement" },
];

function Hero() {
  return (
    <section id="hero" aria-label="Hero" className="relative w-full">
      <div className="relative h-[70vh] w-full overflow-hidden md:h-[88vh]">
        <WireImage ratio="21:9" label="Hero — watch macro" className="h-full [aspect-ratio:auto]" />
        <div className="pointer-events-none absolute inset-0">
          <div className="pr-shell h-full">
            <div className="pointer-events-auto absolute bottom-10 left-5 right-5 md:left-8 md:right-auto md:max-w-[720px] lg:left-10">
              <WireHeading lines={2} width="55%" className="[&>div]:h-[44px] lg:[&>div]:h-[72px]" />
              <WireText lines={2} className="mt-6 max-w-[60ch]" />
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link to="/shop" className="pr-btn pr-btn-primary w-full sm:w-auto">
                  Shop the collection
                </Link>
                <Link to="/heritage" className="pr-btn pr-btn-secondary w-full sm:w-auto">
                  Explore heritage
                </Link>
              </div>
            </div>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-1/2 h-10 w-px -translate-x-1/2 bg-gunmetal"
        />
      </div>
    </section>
  );
}

function MaterialsRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: number) => {
    railRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };
  return (
    <WireSection id="materials" label="Materials">
      <div className="mb-8 flex justify-end gap-3">
        <button
          type="button"
          aria-label="Previous materials"
          onClick={() => scrollBy(-1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gunmetal text-silver transition-colors duration-150 ease-out hover:text-platinum"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          aria-label="Next materials"
          onClick={() => scrollBy(1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gunmetal text-silver transition-colors duration-150 ease-out hover:text-platinum"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {MATERIALS.map((m) => (
          <div key={m.label} className="w-[240px] shrink-0 snap-start md:w-[320px]">
            <WireImage ratio="1:1" label={m.label} />
            <p className="text-caption mt-4 text-silver">{m.caption}</p>
            <WireText lines={2} className="mt-3" />
          </div>
        ))}
      </div>
    </WireSection>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const total = 4;
  return (
    <WireSection id="testimonials" label="Testimonials">
      <div className="relative mx-auto max-w-[800px] text-center">
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() => setActive((a) => (a - 1 + total) % total)}
          className="pr-icon-btn absolute left-0 top-1/2 -translate-y-1/2"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => setActive((a) => (a + 1) % total)}
          className="pr-icon-btn absolute right-0 top-1/2 -translate-y-1/2"
        >
          <ChevronRight size={20} />
        </button>

        <div className="px-10">
          <WireHeading lines={3} width="90%" className="items-center [&>div]:mx-auto [&>div]:h-6" />
          <span aria-hidden="true" className="mx-auto my-8 block h-px w-10 bg-hairline" />
          <WireText lines={1} width="30%" className="mx-auto [&>div]:mx-auto" />
        </div>

        <div className="mt-10 flex justify-center gap-3">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors duration-150 ease-out",
                i === active ? "bg-electric-purple" : "bg-gunmetal",
              )}
            />
          ))}
        </div>
      </div>
    </WireSection>
  );
}

function Index() {
  return (
    <>
      <Hero />

      {/* 02 */}
      <WireSection id="brand-promise" label="Brand promise">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="border-t border-hairline pt-6">
              <WireHeading lines={1} width="70%" className="[&>div]:h-6" />
              <WireText lines={3} className="mt-6" />
            </div>
          ))}
        </div>
      </WireSection>

      {/* 03 */}
      <WireSection id="featured-watch" label="Featured watch">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="lg:sticky lg:top-[120px]">
              <WireLabel>Featured</WireLabel>
              <WireHeading lines={2} width="80%" className="mt-6 [&>div]:h-9 lg:[&>div]:h-14" />
              <WireText lines={3} className="mt-6" />
              <p className="text-body-l mt-8 text-platinum">₱000,000</p>
              <Link
                to="/shop"
                className="text-body mt-6 inline-block border-b border-electric-purple pb-1 text-platinum"
              >
                View watch
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <WireImage ratio="4:5" label="Featured watch — three-quarter" />
          </div>
        </div>
      </WireSection>

      {/* 04 */}
      <WireSection id="craftsmanship" label="Craftsmanship">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <WireImage ratio="3:2" label="Craftsmanship — movement assembly" />
          </div>
          <div className="lg:col-span-5 lg:pt-24">
            <WireHeading lines={2} width="85%" className="[&>div]:h-8 lg:[&>div]:h-10" />
            <WireText lines={4} className="mt-6" />
            <div className="mt-10 grid grid-cols-2 gap-6">
              {[0, 1].map((i) => (
                <div key={i}>
                  <WireHeading lines={1} width="50%" className="[&>div]:h-6" />
                  <WireText lines={1} className="mt-3" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </WireSection>

      {/* 05 */}
      <WireSection id="collection" label="Collection">
        <div className="mb-10 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <WireHeading lines={1} width="240px" className="[&>div]:h-8 lg:[&>div]:h-10" />
          <Link
            to="/collection"
            className="text-body border-b border-electric-purple pb-1 text-platinum"
          >
            View all collections
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.slug}
              to="/collection/$slug"
              params={{ slug: c.slug }}
              className="group block"
            >
              <WireImage
                ratio="4:5"
                label={c.name}
                className="transition-colors duration-150 ease-out group-hover:border-electric-purple"
              />
              <p className="text-body-l mt-4 text-pure-white">{c.name}</p>
              <WireText lines={1} width="40%" className="mt-3" />
            </Link>
          ))}
        </div>
      </WireSection>

      {/* 06 */}
      <FullBleedSection id="heritage" label="Heritage" className="bg-rich-black">
        <WireImage ratio="16:9" label="Heritage — motorsport archive" />
        <div className="pr-shell mt-14 text-center">
          <WireHeading
            lines={2}
            width="50%"
            className="items-center [&>div]:mx-auto [&>div]:h-8 lg:[&>div]:h-10"
          />
          <WireText lines={3} className="mx-auto mt-6 max-w-[60ch] [&>div]:mx-auto" />
          <Link to="/heritage" className="pr-btn pr-btn-secondary mt-10">
            Read our heritage
          </Link>
        </div>
      </FullBleedSection>

      {/* 07 */}
      <MaterialsRail />

      {/* 08 */}
      <WireSection id="on-the-wrist" label="On the wrist">
        <WireHeading lines={1} width="200px" className="mb-10 [&>div]:h-7 lg:[&>div]:h-8" />
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
          <WireImage ratio="4:5" label="On the wrist 01" />
          <WireImage ratio="9:16" label="On the wrist 02" className="lg:mt-14" />
          <WireImage
            ratio="4:5"
            label="On the wrist 03"
            className="col-span-2 lg:col-span-1 lg:mt-28"
          />
        </div>
      </WireSection>

      {/* 09 */}
      <Testimonials />

      {/* 10 */}
      <FullBleedSection id="limited-edition" label="Limited edition" className="bg-rich-black">
        <div className="relative">
          <WireImage ratio="21:9" label="Limited edition — hero" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <WireHeading
              lines={1}
              width="320px"
              className="items-center [&>div]:mx-auto [&>div]:h-9 lg:[&>div]:h-14"
            />
            <WireText lines={2} className="mx-auto mt-6 max-w-[48ch] [&>div]:mx-auto" />
            <p className="text-body mt-6 text-silver">000 / 100 pieces</p>
            <button type="button" className="pr-btn pr-btn-primary mt-8">
              Join the waitlist
            </button>
          </div>
        </div>
      </FullBleedSection>

      {/* 11 */}
      <WireSection id="warranty-service" label="Warranty and service">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {["5-year warranty", "Certified servicing", "Lifetime support"].map((title) => (
            <div key={title}>
              <span
                aria-hidden="true"
                className="relative block h-12 w-12 border border-gunmetal"
              >
                <svg className="h-full w-full" viewBox="0 0 48 48" aria-hidden="true">
                  <line x1="0" y1="0" x2="48" y2="48" stroke="#303030" strokeWidth="1" />
                  <line x1="48" y1="0" x2="0" y2="48" stroke="#303030" strokeWidth="1" />
                </svg>
              </span>
              <h2 className="text-h3 mt-6">{title}</h2>
              <WireText lines={2} className="mt-4" />
            </div>
          ))}
        </div>
        <Link to="/warranty-service" className="pr-btn pr-btn-secondary mt-14">
          Warranty and service
        </Link>
      </WireSection>

      <HomeFaq />

      {/* 12 */}
      <section
        id="final-cta"
        aria-label="Final call to action"
        className="pr-section border-t border-hairline bg-obsidian"
      >
        <div className="pr-shell">
          <div className="pr-container text-center">
            <WireLabel className="mb-10">Final CTA</WireLabel>
            <WireHeading
              lines={2}
              width="45%"
              className="items-center [&>div]:mx-auto [&>div]:h-9 lg:[&>div]:h-14"
            />
            <WireText lines={2} className="mx-auto mt-6 max-w-[52ch] [&>div]:mx-auto" />
            <div className="mt-10">
              <Link to="/shop" className="pr-btn pr-btn-primary">
                Shop all watches
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const HOME_FAQ_IDS = ["faq-1", "faq-2", "faq-3", "faq-4"];

function HomeFaq() {
  const [open, setOpen] = useState<Record<string, boolean>>({ "faq-1": true });

  const allQuestionsLink = (className: string) => (
    <Link
      to="/contact"
      className={cn(
        "text-body inline-block border-b border-electric-purple pb-1 text-platinum hover:text-pure-white",
        className
      )}
    >
      All questions
    </Link>
  );

  return (
    <WireSection id="faq" label="FAQ">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[160px]">
            <h2>
              <WireHeading lines={2} width="70%" />
            </h2>
            <WireText lines={2} className="mt-6 max-w-[60ch]" />
            <div className="mt-8 hidden lg:block">{allQuestionsLink("")}</div>
          </div>
        </div>
        <div className="lg:col-span-7">
          {HOME_FAQ_IDS.map((id) => (
            <FaqAccordionItem
              key={id}
              id={`home-${id}`}
              open={Boolean(open[id])}
              onToggle={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}
              questionWidth="75%"
              paddingClass="py-7"
              headingLevel="h3"
            />
          ))}
          <div className="mt-8 lg:hidden">{allQuestionsLink("w-full text-center")}</div>
        </div>
      </div>
    </WireSection>
  );
}
