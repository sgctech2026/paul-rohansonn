import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { ShopReel } from "@/components/ShopReel";
import { ShopHero } from "@/components/ShopHero";
import { useMemo, useState, type ReactNode } from "react";
import { Check, ChevronRight, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { SHOP } from "@/content/shop";
import { Ambient, ShowroomCard } from "@/components/showroom";
import { COLLECTIONS_CONTENT } from "@/content/collections";
import { cn } from "@/lib/utils";
import { COLLECTIONS, FINISHES, PRODUCTS } from "@/data/products";
import { DEFAULT_TINT, FINISH_SWATCH, tintFor, tintVars } from "@/data/tints";

type SortKey = "featured" | "newest" | "name";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "newest", label: "Newest" },
  { key: "name", label: "Name: A to Z" },
];

type ShopSearch = {
  collection?: string | undefined;
  collections?: string | undefined;
  finish?: string | undefined;
  movement?: string | undefined;
  strap?: string | undefined;
  availability?: string | undefined;
  sort?: SortKey | undefined;
  shown?: number | undefined;
};

const PAGE_SIZE = 9;

const HAS_LIMITED = PRODUCTS.some((p) => p.limited);

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const str = (v: unknown) => (typeof v === "string" && v.length > 0 ? v : undefined);
    const num = (v: unknown) => {
      const n = Number(v);
      return Number.isFinite(n) ? n : undefined;
    };
    const sort = str(search["sort"]) as SortKey | undefined;
    return {
      collection: str(search["collection"]),
      collections: str(search["collections"]),
      finish: str(search["finish"]),
      movement: str(search["movement"]),
      strap: str(search["strap"]),
      availability: str(search["availability"]),
      sort: SORTS.some((s) => s.key === sort) ? sort : undefined,
      shown: num(search["shown"]),
    };
  },
  head: () => ({
    meta: [
      { title: "Shop All Watches — Paul Rohanson" },
      {
        name: "description",
        content:
          "Browse all Paul Rohanson timepieces. Filter by collection, price, case size, movement and material.",
      },
      { property: "og:title", content: "Shop All Watches — Paul Rohanson" },
      {
        property: "og:description",
        content:
          "Browse all Paul Rohanson timepieces. Filter by collection, price, case size, movement and material.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

/** Filter options come from the watches themselves, so a filter appears once it can narrow. */
const MOVEMENT_OPTIONS = [...new Set(PRODUCTS.map((p) => p.movement))];
const STRAP_OPTIONS = [...new Set(PRODUCTS.map((p) => p.strap))];
const SHOW_AVAILABILITY = PRODUCTS.some((p) => !p.inStock) || PRODUCTS.some((p) => p.limited);

const listOf = (v?: string) => (v ? v.split(",").filter(Boolean) : []);
const toParam = (arr: string[]) => (arr.length ? arr.join(",") : undefined);

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });
  const [filtersOpen, setFiltersOpen] = useState(false);

  const setSearch = (patch: Partial<ShopSearch>) => {
    navigate({
      search: (prev) => ({ ...prev, shown: undefined, ...patch }),
      replace: true,
    });
  };

  const activeCollection = search.collection ?? "all";
  const collections = listOf(search["collections"]);
  const finishes = listOf(search["finish"]);
  const movements = listOf(search["movement"]);
  const straps = listOf(search["strap"]);
  const availability = listOf(search["availability"]);
  const sort: SortKey = search.sort ?? "featured";

  const activeFilterCount =
    collections.length + finishes.length + movements.length + straps.length + availability.length;

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (activeCollection !== "all" && p.collectionSlug !== activeCollection) return false;
      if (collections.length && !collections.includes(p.collectionSlug)) return false;
      if (finishes.length && !finishes.includes(p.finish)) return false;
      if (movements.length && !movements.includes(p.movement)) return false;
      if (straps.length && !straps.includes(p.strap)) return false;
      if (availability.length) {
        const ok =
          (availability.includes("in-stock") && p.inStock) ||
          (availability.includes("limited") && p.limited);
        if (!ok) return false;
      }
      return true;
    });

    list = [...list];
    if (sort === "newest") list.reverse();
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCollection, collections, finishes, movements, straps, availability, sort]);

  const shown = Math.min(search.shown ?? PAGE_SIZE, filtered.length);
  const visible = filtered.slice(0, shown);

  /** Visible products grouped by collection, in the site-wide collection order. */
  const groups = COLLECTIONS.map((c) => ({
    ...c,
    products: visible.filter((p) => p.collectionSlug === c.slug),
  })).filter((g) => g.products.length > 0);

  const clearAll = () =>
    navigate({
      search: (prev) => ({ collection: prev.collection, sort: prev.sort }),
      replace: true,
    });

  const toggle = (key: keyof ShopSearch, current: string[], value: string) => {
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    setSearch({ [key]: toParam(next) } as Partial<ShopSearch>);
  };

  const collectionName = COLLECTIONS.find((c) => c.slug === activeCollection)?.name ?? "All";

  /** Every active filter as a removable chip for the toolbar. */
  const activeChips: { key: string; label: string; clear: () => void }[] = [
    ...(activeCollection !== "all"
      ? [
          {
            key: "collection",
            label: collectionName,
            clear: () => setSearch({ collection: undefined }),
          },
        ]
      : []),
    ...finishes.map((f) => ({
      key: `finish-${f}`,
      label: `${f} finish`,
      clear: () => toggle("finish", finishes, f),
    })),
    ...availability.map((a) => ({
      key: `avail-${a}`,
      label: a === "limited" ? "Limited edition" : "In stock",
      clear: () => toggle("availability", availability, a),
    })),
    ...movements.map((m) => ({
      key: `mv-${m}`,
      label: m,
      clear: () => toggle("movement", movements, m),
    })),
    ...straps.map((st) => ({
      key: `st-${st}`,
      label: st,
      clear: () => toggle("strap", straps, st),
    })),
  ];

  const pageTint = activeCollection === "all" ? DEFAULT_TINT : tintFor(activeCollection);

  return (
    // .pg-rhythm: shared margins, section spacing and dividers (as on Home and About)
    <div className="pg-rhythm relative isolate min-h-screen" style={tintVars(pageTint)}>
      <Ambient tint={pageTint} className="-z-10" />

      {/* HERO: heading, intro, collection links and a fan of watches */}
      <ShopHero gridId="shop-grid" />

      {/* SIDEBAR + GROUPED GRID */}
      <section id="shop-grid" aria-label="All watches" className="pr-shell scroll-mt-24">
        <div className="pr-container lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
          {/* Phone/tablet: the sidebar folds away behind this toggle */}
          <div className="mt-6 flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="shop-filters"
              onClick={() => setFiltersOpen((o) => !o)}
              className="sr-chip gap-2"
            >
              <SlidersHorizontal size={13} aria-hidden="true" />
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </button>
            <Link to="/search" aria-label="Search watches" className="sr-round">
              <Search size={16} aria-hidden="true" />
            </Link>
          </div>

          <aside
            id="shop-filters"
            aria-label="Filter and sort watches"
            className={cn("shop-side lg:block", filtersOpen ? "block" : "hidden")}
          >
            <div className="shop-side-inner">
              <div className="hidden items-center justify-between pb-4 lg:flex">
                <p className="sr-label text-platinum">Filters</p>
                <Link to="/search" aria-label="Search watches" className="sr-round h-8 w-8">
                  <Search size={14} aria-hidden="true" />
                </Link>
              </div>

              <SideGroup label="Collection" value={collectionName}>
                {[{ name: "All", slug: "all" }, ...COLLECTIONS].map((c) => (
                  <SideOption
                    key={c.slug}
                    kind="radio"
                    active={activeCollection === c.slug}
                    onClick={() => setSearch({ collection: c.slug === "all" ? undefined : c.slug })}
                  >
                    {c.name}
                  </SideOption>
                ))}
              </SideGroup>

              <SideGroup label="Finish" value={finishes.length ? finishes.join(", ") : "Any"}>
                {FINISHES.map((f) => (
                  <SideOption
                    key={f}
                    kind="check"
                    swatch={FINISH_SWATCH[f] ?? "#555"}
                    active={finishes.includes(f)}
                    onClick={() => toggle("finish", finishes, f)}
                  >
                    {f}
                  </SideOption>
                ))}
              </SideGroup>

              {SHOW_AVAILABILITY && (
                <SideGroup
                  label="Availability"
                  value={
                    availability.length
                      ? availability
                          .map((a) => (a === "limited" ? "Limited" : "In stock"))
                          .join(", ")
                      : "Any"
                  }
                >
                  <SideOption
                    kind="check"
                    active={availability.includes("in-stock")}
                    onClick={() => toggle("availability", availability, "in-stock")}
                  >
                    In stock
                  </SideOption>
                  {/* Only offered once a watch is actually marked limited */}
                  {HAS_LIMITED && (
                    <SideOption
                      kind="check"
                      active={availability.includes("limited")}
                      onClick={() => toggle("availability", availability, "limited")}
                    >
                      Limited edition
                    </SideOption>
                  )}
                </SideGroup>
              )}

              {/* a filter with a single option cannot narrow anything: shown from two up */}
              {MOVEMENT_OPTIONS.length > 1 && (
                <SideGroup label="Movement" value={movements.length ? "Selected" : "Any"}>
                  {MOVEMENT_OPTIONS.map((m) => (
                    <SideOption
                      key={m}
                      kind="check"
                      active={movements.includes(m)}
                      onClick={() => toggle("movement", movements, m)}
                    >
                      {m}
                    </SideOption>
                  ))}
                </SideGroup>
              )}

              {STRAP_OPTIONS.length > 1 && (
                <SideGroup label="Strap" value={straps.length ? "Selected" : "Any"}>
                  {STRAP_OPTIONS.map((s) => (
                    <SideOption
                      key={s}
                      kind="check"
                      active={straps.includes(s)}
                      onClick={() => toggle("strap", straps, s)}
                    >
                      {s}
                    </SideOption>
                  ))}
                </SideGroup>
              )}

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="sr-chip mt-6 gap-2"
                  aria-label={`Clear ${activeFilterCount} filters`}
                >
                  <X size={12} aria-hidden="true" />
                  Clear ({activeFilterCount})
                </button>
              )}
            </div>
          </aside>

          <div className="min-w-0">
            {/* toolbar: what is active, and how it is ordered */}
            <div className="sh-toolbar mt-8">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span
                  className="mr-2 text-[12px] uppercase tracking-[0.14em] text-platinum"
                  aria-live="polite"
                >
                  {filtered.length} {filtered.length === 1 ? "watch" : "watches"}
                </span>
                {activeChips.length === 0 ? (
                  <span className="text-[12px] text-ash">· All collections</span>
                ) : (
                  activeChips.map((c) => (
                    <button
                      key={c.key}
                      type="button"
                      onClick={c.clear}
                      className="sh-active"
                      aria-label={`Remove filter ${c.label}`}
                    >
                      {c.label}
                      <X size={12} aria-hidden="true" />
                    </button>
                  ))
                )}
              </div>
              <div role="group" aria-label="Sort" className="sh-sort">
                {SORTS.map((o) => (
                  <button
                    key={o.key}
                    type="button"
                    aria-pressed={sort === o.key}
                    data-active={sort === o.key ? "true" : undefined}
                    onClick={() => setSearch({ sort: o.key === "featured" ? undefined : o.key })}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <EmptyState onClear={clearAll} />
            ) : (
              <>
                {groups.map((g, gi) => (
                  <section
                    key={g.slug}
                    aria-labelledby={`shop-group-${g.slug}`}
                    className="sh-group mt-12 first:mt-8 md:mt-16 md:first:mt-10"
                    style={tintVars(tintFor(g.slug))}
                  >
                    <div className="sh-group-head mb-8">
                      <div className="relative">
                        <p className="pv-eyebrow">
                          <span className="pv-eyebrow-n">{g.products.length}</span>
                          {g.products.length === 1 ? "reference" : "references"}
                          <span aria-hidden="true" className="pv-eyebrow-rule" />
                        </p>
                        <h2
                          id={`shop-group-${g.slug}`}
                          className="pv-title mt-3 text-[34px] md:text-[56px]"
                        >
                          <span data-accent="true">{g.name}</span>
                        </h2>
                        <p className="mt-2 text-[14px] text-silver">
                          {COLLECTIONS_CONTENT.index.tiles[g.slug]?.description}
                        </p>
                      </div>
                      <Link
                        to="/collection/$slug"
                        params={{ slug: g.slug }}
                        className="relative inline-flex shrink-0 items-center gap-1 pb-1 text-[11px] uppercase tracking-[0.12em] text-platinum hover:text-[var(--sr-accent)]"
                      >
                        View collection <ChevronRight size={12} aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
                      {g.products.map((p, i) => (
                        <ShowroomCard key={p.slug} product={p} eager={gi === 0 && i < 3} quickAdd />
                      ))}
                    </div>
                  </section>
                ))}

                {/* PAGINATION: only when there are more watches to load */}
                {visible.length < filtered.length && (
                  <div className="mt-16 flex flex-col items-center gap-5">
                    <p className="sr-label">
                      {SHOP.pagination.progress(visible.length, filtered.length)}
                    </p>
                    <div className="h-[2px] w-[240px] overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full bg-[var(--sr-accent)]"
                        style={{ width: `${(visible.length / filtered.length) * 100}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        navigate({
                          search: (prev) => ({
                            ...prev,
                            shown: (prev.shown ?? PAGE_SIZE) + PAGE_SIZE,
                          }),
                          replace: true,
                        })
                      }
                      className="sr-btn"
                    >
                      {SHOP.pagination.button}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <ShopReel />

      <ReviewCarousel />
    </div>
  );
}

/* ---------------- Sidebar pieces ---------------- */

function SideGroup({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children: ReactNode;
}) {
  return (
    <div role="group" aria-label={label} className="shop-side-group">
      <p className="sr-label">
        {label} <strong>{value}</strong>
      </p>
      <div className="mt-3 flex flex-col">{children}</div>
    </div>
  );
}

/** One filter row: a round dot for pick-one groups, a square tick for multi-select. */
function SideOption({
  kind,
  active,
  onClick,
  swatch,
  children,
}: {
  kind: "radio" | "check";
  active: boolean;
  onClick: () => void;
  swatch?: string | undefined;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      data-active={active ? "true" : undefined}
      onClick={onClick}
      className="shop-opt"
    >
      <span className={kind === "radio" ? "shop-opt-dot" : "shop-opt-box"} aria-hidden="true">
        {kind === "check" && active && <Check size={10} strokeWidth={3} />}
      </span>
      {swatch && (
        <span className="shop-opt-swatch" style={{ background: swatch }} aria-hidden="true" />
      )}
      <span className="min-w-0">{children}</span>
    </button>
  );
}

/* ---------------- Empty ---------------- */

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="sr-panel mx-auto mt-10 flex max-w-[560px] flex-col items-center px-8 py-20 text-center">
      <div className="sr-round h-14 w-14">
        <SearchX size={24} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h2 className="sr-display mt-8 text-[24px]">{SHOP.empty.heading}</h2>
      <p className="text-body mt-3 text-silver">{SHOP.empty.body}</p>
      <button type="button" onClick={onClear} className="sr-btn mt-8">
        {SHOP.empty.button}
      </button>
    </div>
  );
}
