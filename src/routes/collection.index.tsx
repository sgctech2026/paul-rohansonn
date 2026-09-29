import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { WireImage } from "@/components/wire";
import { formatPHP } from "@/context/cart";
import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { COLLECTIONS_CONTENT, COLLECTION_DISPLAY } from "@/content/collections";
import { landscapeAt } from "@/data/temp-images";
import { COLLECTION_TILE } from "@/data/images";

const TITLE = "The Collection — Paul Rohanson";
const DESC =
  "All nine Paul Rohanson timepieces across ODA, Cresc and Echelon: Japanese automatic movements, rose gold detailing, full-grain leather.";

export const Route = createFileRoute("/collection/")({
  validateSearch: (s: Record<string, unknown>): { collection?: string } =>
    typeof s["collection"] === "string" ? { collection: s["collection"] } : {},
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

export function collectionCount(slug: string) {
  return PRODUCTS.filter((p) => p.collectionSlug === slug).length;
}

/** Tile used by the "Other collections" row on individual collection pages. */
export function CollectionTile({
  name,
  slug,
  ratio = "4:3",
  index = 0,
}: {
  name: string;
  slug: string;
  ratio?: "4:3" | "16:9" | "3:2";
  index?: number;
}) {
  const count = collectionCount(slug);
  const copy = COLLECTIONS_CONTENT.index.tiles[slug];
  return (
    <Link to="/collection/$slug" params={{ slug }} className="group block">
      <WireImage
        ratio={ratio}
        fill
        label={copy?.imageLabel ?? name}
        src={COLLECTION_TILE[slug] ?? landscapeAt(index)}
        className="transition-colors duration-200 group-hover:border-gold"
      />
      <h3 className="mt-6 text-h3 pr-heading">{name}</h3>
      <p className="mt-1 text-caption text-ash">
        {count} {count === 1 ? "watch" : "watches"}
      </p>
      <p className="text-body mt-4 text-silver">{copy?.description}</p>
    </Link>
  );
}

const C = COLLECTION_DISPLAY;

function variantName(name: string, collection: string) {
  return name.replace(new RegExp(`^${collection}\\s+`, "i"), "").toUpperCase();
}

function Page() {
  const { collection } = Route.useSearch();
  const navigate = useNavigate({ from: "/collection/" });
  const active = COLLECTIONS.some((c) => c.slug === collection) ? collection! : "all";
  const tabsRef = useRef<HTMLDivElement>(null);
  const [headerH, setHeaderH] = useState(0);

  useEffect(() => {
    const h = document.querySelector("header");
    if (!h) return;
    const update = () => setHeaderH(h.getBoundingClientRect().height);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(h);
    return () => ro.disconnect();
  }, []);

  const select = (slug: string) => {
    navigate({ search: slug === "all" ? {} : { collection: slug }, replace: true, resetScroll: false });
    requestAnimationFrame(() => {
      const target = document.getElementById("collection-groups");
      if (!target) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - (tabsRef.current?.offsetHeight ?? 0);
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    });
  };

  const groups = COLLECTIONS.filter((c) => active === "all" || c.slug === active);
  const tabs = [{ slug: "all", label: C.allTab }, ...COLLECTIONS.map((c) => ({ slug: c.slug, label: C.tabLabels[c.slug] ?? c.name }))];

  return (
    <>
      <header className="bg-obsidian px-5 pb-[72px] pt-[120px] text-center">
        <p className="text-[13px] font-medium tracking-[0.18em] text-gold">{C.header.eyebrow}</p>
        <h1 className="pr-heading mt-6 text-[34px] font-light leading-[1.12] tracking-[0.01em] text-platinum sm:text-[52px]">
          {C.header.heading}
        </h1>
        <div aria-hidden className="mx-auto mt-6 h-[2px] w-16 bg-gold" />
        <p className="mx-auto mt-6 max-w-[52ch] text-[17px] leading-[1.75] text-silver">{C.header.body}</p>
      </header>

      <div
        ref={tabsRef}
        style={{ top: headerH }}
        className="sticky z-40 border-y border-hairline bg-obsidian/95 backdrop-blur"
      >
        <div
          role="tablist"
          aria-label="Filter by collection"
          className="mx-auto flex h-16 max-w-[1440px] snap-x items-center gap-10 overflow-x-auto px-5 md:justify-center"
        >
          {tabs.map((t) => (
            <button
              key={t.slug}
              type="button"
              role="tab"
              aria-selected={active === t.slug}
              aria-controls="collection-groups"
              onClick={() => select(t.slug)}
              className="pr-cd-tab shrink-0 snap-start text-[15px] tracking-[0.08em]"
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div id="collection-groups">
        {groups.map((c, gi) => {
          const g = C.groups[c.slug]!;
          const items = PRODUCTS.filter((p) => p.collectionSlug === c.slug);
          return (
            <section
              key={c.slug}
              aria-labelledby={`group-${c.slug}`}
              className={`${gi % 2 === 0 ? "bg-obsidian" : "bg-rich-black"} ${gi > 0 ? "border-t border-hairline" : ""} py-[120px]`}
            >
              <div className="mx-auto max-w-[1440px] px-5 md:px-12 xl:px-16 min-[1281px]:max-w-[1440px] max-[1280px]:max-w-[1280px]">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 id={`group-${c.slug}`} className="pr-heading text-[32px] font-light leading-[1.2] text-platinum">
                    {g.name}
                    <span className="text-gold max-[1100px]:block max-sm:mt-1">
                      <span className="max-[1100px]:hidden"> — </span>
                      {g.subtitle}
                    </span>
                  </h2>
                  <p className="shrink-0 text-[15px] text-silver">{C.countLabel(items.length)}</p>
                </div>
                <div aria-hidden className="mt-5 h-px w-full bg-gunmetal" />
                <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.75] text-silver">{g.description}</p>
                <Link
                  to="/collection/$slug"
                  params={{ slug: c.slug }}
                  className="pr-cd-explore mt-5 inline-flex items-center gap-2 border-b border-gold pb-1 text-[15px] text-platinum"
                >
                  {C.explore}
                  <ArrowRight size={16} className="text-gold" aria-hidden />
                </Link>

                <ul className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 xl:gap-10 max-[1280px]:xl:gap-8">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <Link to="/product/$slug" params={{ slug: p.slug }} className="pr-cd-card block">
                        <div className="pr-cd-frame aspect-[4/5] overflow-hidden">
                          {p.photo ? (
                            <img src={p.photo} alt={p.name} loading="lazy" className="pr-cd-photo h-full w-full object-cover" />
                          ) : (
                            <WireImage ratio="4:5" fill label={`${p.name} — front view`} />
                          )}
                        </div>
                        <h3 className="pr-cd-name mt-5 text-[18px] uppercase tracking-[0.08em] text-platinum">
                          {variantName(p.name, c.name)}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-ash">{p.ref}</p>
                        <p className="mt-2.5 text-[15px] text-silver">{formatPHP(p.price)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      <section className="border-t border-hairline bg-obsidian py-[120px] text-center">
        <h2 className="pr-heading text-[36px] font-light text-platinum">{C.closing.heading}</h2>
        <Link to="/shop" className="pr-btn pr-btn-secondary mt-10 inline-flex items-center gap-2">
          {C.closing.button}
          <ArrowRight size={20} className="text-gold" aria-hidden />
        </Link>
      </section>
    </>
  );
}
