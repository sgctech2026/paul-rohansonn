import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, SearchX, SlidersHorizontal, X } from "lucide-react";
import { SHOP } from "@/content/shop";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/utils";
import { formatPHP, useCart } from "@/context/cart";
import { COLLECTIONS, FINISHES, MOVEMENTS, PRODUCTS, STRAPS } from "@/data/products";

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

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const str = (v: unknown) => (typeof v === "string" && v.length > 0 ? v : undefined);
    const num = (v: unknown) => {
      const n = Number(v);
      return Number.isFinite(n) ? n : undefined;
    };
    const sort = str(search['sort']) as SortKey | undefined;
    return {
      collection: str(search['collection']),
      collections: str(search['collections']),
      finish: str(search['finish']),
      movement: str(search['movement']),
      strap: str(search['strap']),
      availability: str(search['availability']),
      sort: SORTS.some((s) => s.key === sort) ? sort : undefined,
      shown: num(search['shown']),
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

const listOf = (v?: string) => (v ? v.split(",").filter(Boolean) : []);
const toParam = (arr: string[]) => (arr.length ? arr.join(",") : undefined);

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });
  const [sheetOpen, setSheetOpen] = useState(false);

  const setSearch = (patch: Partial<ShopSearch>) => {
    navigate({
      search: (prev) => ({ ...prev, shown: undefined, ...patch }),
      replace: true,
    });
  };

  const activeCollection = search.collection ?? "all";
  const collections = listOf(search['collections']);
  const finishes = listOf(search['finish']);
  const movements = listOf(search['movement']);
  const straps = listOf(search['strap']);
  const availability = listOf(search['availability']);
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

  const clearAll = () =>
    navigate({
      search: (prev) => ({ collection: prev.collection, sort: prev.sort }),
      replace: true,
    });

  const toggle = (key: keyof ShopSearch, current: string[], value: string) => {
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    setSearch({ [key]: toParam(next) } as Partial<ShopSearch>);
  };

  const filterGroups = (
    <FilterGroups
      collections={collections}
      finishes={finishes}
      movements={movements}
      straps={straps}
      availability={availability}
      onToggle={toggle}
    />
  );

  return (
    <div>
      {/* 02 CATEGORY RAIL */}
      <div className="sticky top-16 z-30 border-b border-hairline bg-obsidian">
        <div className="pr-shell">
          <div className="scrollbar-none flex h-14 items-center gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[{ name: "All", slug: "all" }, ...COLLECTIONS].map((c) => {
              const active = activeCollection === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() =>
                    setSearch({ collection: c.slug === "all" ? undefined : c.slug })
                  }
                  className={cn(
                    "relative shrink-0 snap-start whitespace-nowrap py-4 text-[14px] transition-colors duration-200 ease-out",
                    active ? "text-pure-white" : "text-silver hover:text-platinum",
                  )}
                >
                  {c.name}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-electric-purple" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 01 PAGE INTRODUCTION */}
      <section className="pr-shell pt-24 pb-10">
        <div className="pr-container">
          <nav aria-label="Breadcrumb" className="text-caption text-silver">
            <Link to="/" className="transition-colors duration-200 hover:text-platinum">
              Home
            </Link>
            <span className="px-2 text-ash">/</span>
            <span className="text-platinum">Shop</span>
          </nav>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <h1 className="pr-heading text-h1 min-w-[220px] flex-1">{SHOP.intro.heading}</h1>
            <p className="text-caption text-silver">
              {filtered.length} {filtered.length === 1 ? "watch" : "watches"}
            </p>
          </div>
          <p className="text-body mt-6 max-w-[60ch] text-silver">{SHOP.intro.body}</p>
        </div>
      </section>

      {/* 03 FILTER + SORT BAR */}
      <div className="border-y border-hairline">
        <div className="pr-shell">
          <div className="flex h-16 items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="pr-btn pr-btn-secondary h-10 gap-3 px-4 text-silver lg:invisible lg:pointer-events-none"
            >
              <SlidersHorizontal size={24} className="h-6 w-6" aria-hidden />
              Filters
              {activeFilterCount > 0 && (
                <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-electric-purple px-1 text-[11px] leading-none text-pure-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <p className="hidden text-caption text-silver sm:block">
              {filtered.length} results
            </p>

            <SortMenu value={sort} onChange={(key) => setSearch({ sort: key })} />
          </div>
        </div>
      </div>

      {/* 04 + 05 */}
      <section className={cn("pr-shell py-14", filtered.length > 0 && "pr-surface-rich")}>
        <div className="pr-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-[200px]">
                {filterGroups}
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="mt-8 text-caption text-silver underline underline-offset-4 transition-colors duration-200 hover:text-platinum"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </aside>

            <div className="lg:col-span-9">
              {filtered.length === 0 ? (
                <EmptyState onClear={clearAll} />
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 lg:gap-10">
                    {visible.map((p, i) => (
                      <ProductCard key={p.slug} product={p} index={i} />
                    ))}
                  </div>

                  {/* 06 PAGINATION */}
                  <div className="mt-[72px] flex flex-col items-center gap-6">
                    <p className="text-caption text-silver">
                      {SHOP.pagination.progress(visible.length, filtered.length)}
                    </p>
                    <div className="h-[2px] w-[240px] bg-hairline">
                      <div
                        className="h-full bg-electric-purple"
                        style={{ width: `${(visible.length / filtered.length) * 100}%` }}
                      />
                    </div>
                    {visible.length < filtered.length ? (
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
                        className="pr-btn pr-btn-secondary w-full sm:w-auto"
                      >
                        {SHOP.pagination.button}
                      </button>
                    ) : (
                      <p className="text-caption text-ash">
                        {SHOP.pagination.end(filtered.length)}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {sheetOpen && (
        <FilterSheet
          onClose={() => setSheetOpen(false)}
          count={filtered.length}
          onClear={clearAll}
        >
          {filterGroups}
        </FilterSheet>
      )}
    </div>
  );
}

/* ---------------- Filters ---------------- */

function Checkbox({
  checked,
  label,
  count,
  onChange,
}: {
  checked: boolean;
  label: string;
  count?: number;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-2 text-[14px]">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden
        className={cn(
          "flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border border-gunmetal peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--color-focus)]",
          checked && "border-electric-purple bg-electric-purple",
        )}
      >
        {checked && <Check size={12} className="text-pure-white" />}
      </span>
      <span className={cn(checked ? "text-platinum" : "text-silver")}>{label}</span>
      {count !== undefined && <span className="ml-auto text-caption text-ash">{count}</span>}
    </label>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-hairline py-8">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-[14px] text-platinum"
      >
        {title}
        <ChevronDown
          size={16}
          className={cn("text-silver transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}

function FilterGroups({
  collections,
  finishes,
  movements,
  straps,
  availability,
  onToggle,
}: {
  collections: string[];
  finishes: string[];
  movements: string[];
  straps: string[];
  availability: string[];
  onToggle: (key: keyof ShopSearch, current: string[], value: string) => void;
}) {
  return (
    <div className="border-t border-hairline">
      <Group title="Collection">
        {COLLECTIONS.map((c) => (
          <Checkbox
            key={c.slug}
            label={c.name}
            count={PRODUCTS.filter((p) => p.collectionSlug === c.slug).length}
            checked={collections.includes(c.slug)}
            onChange={() => onToggle("collections", collections, c.slug)}
          />
        ))}
      </Group>

      <Group title="Finish">
        {FINISHES.map((f) => (
          <Checkbox
            key={f}
            label={f}
            count={PRODUCTS.filter((p) => p.finish === f).length}
            checked={finishes.includes(f)}
            onChange={() => onToggle("finish", finishes, f)}
          />
        ))}
      </Group>

      <Group title="Movement">
        {MOVEMENTS.map((m) => (
          <Checkbox
            key={m}
            label={m}
            checked={movements.includes(m)}
            onChange={() => onToggle("movement", movements, m)}
          />
        ))}
      </Group>

      <Group title="Strap">
        {STRAPS.map((s) => (
          <Checkbox
            key={s}
            label={s}
            checked={straps.includes(s)}
            onChange={() => onToggle("strap", straps, s)}
          />
        ))}
      </Group>

      <Group title="Availability">
        <Checkbox
          label="In stock"
          checked={availability.includes("in-stock")}
          onChange={() => onToggle("availability", availability, "in-stock")}
        />
        <Checkbox
          label="Limited edition"
          checked={availability.includes("limited")}
          onChange={() => onToggle("availability", availability, "limited")}
        />
      </Group>
    </div>
  );
}

function FilterSheet({
  children,
  onClose,
  onClear,
  count,
}: {
  children: React.ReactNode;
  onClose: () => void;
  onClear: () => void;
  count: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    node?.querySelector<HTMLElement>("button, input, a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !node) return;
      const items = Array.from(
        node.querySelectorAll<HTMLElement>("button, [href], input:not([type=hidden])"),
      ).filter((el) => !el.hasAttribute("disabled"));
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <div className="absolute inset-0 bg-obsidian/80" onClick={onClose} aria-hidden />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        className="absolute inset-x-0 bottom-0 flex h-[90vh] flex-col border-t border-gunmetal bg-graphite"
      >
        <div className="flex items-center justify-between px-5 pt-3">
          <span className="mx-auto h-1 w-10 rounded-[2px] bg-gunmetal" aria-hidden />
          <button type="button" onClick={onClose} aria-label="Close filters" className="pr-icon-btn">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-6">{children}</div>
        <div className="flex items-center gap-4 border-t border-hairline bg-graphite p-5">
          <button
            type="button"
            onClick={onClear}
            className="pr-btn flex-1 text-silver hover:text-platinum"
          >
            Clear all
          </button>
          <button type="button" onClick={onClose} className="pr-btn pr-btn-primary flex-1">
            Show {count} results
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Sort ---------------- */

function SortMenu({ value, onChange }: { value: SortKey; onChange: (k: SortKey) => void }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(SORTS.findIndex((s) => s.key === value));
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const label = SORTS.find((s) => s.key === value)?.label ?? "Featured";

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-[14px] text-silver transition-colors duration-200 hover:text-platinum"
      >
        Sort: <span className="text-platinum">{label}</span>
        <ChevronDown size={16} className={cn("transition-transform duration-200", open && "rotate-180")} />
      </button>

      {open && (
        <ul
          role="listbox"
          tabIndex={-1}
          aria-label="Sort by"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setIndex((i) => (i + 1) % SORTS.length);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setIndex((i) => (i - 1 + SORTS.length) % SORTS.length);
            } else if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onChange(SORTS[index]!.key);
              setOpen(false);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          ref={(el) => el?.focus()}
          className="absolute right-0 top-[calc(100%+12px)] z-40 w-60 border border-gunmetal bg-graphite py-2"
        >
          {SORTS.map((s, i) => {
            const selected = s.key === value;
            return (
              <li key={s.key} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(s.key);
                    setOpen(false);
                  }}
                  onMouseEnter={() => setIndex(i)}
                  className={cn(
                    "w-full border-l px-4 py-2 text-left text-[14px] transition-colors duration-200",
                    selected ? "border-electric-purple text-platinum" : "border-transparent text-silver",
                    i === index && "bg-graphite",
                  )}
                >
                  {s.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}



/* ---------------- Empty ---------------- */

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center py-40 text-center">
      <div className="flex h-16 w-16 items-center justify-center border border-gunmetal">
        <SearchX size={32} strokeWidth={1.5} aria-hidden="true" className="text-ash" />
      </div>
      <h2 className="pr-heading text-h3 mt-8 text-platinum">{SHOP.empty.heading}</h2>
      <p className="text-body mt-3 text-silver">{SHOP.empty.body}</p>
      <button type="button" onClick={onClear} className="pr-btn pr-btn-primary mt-8">
        {SHOP.empty.button}
      </button>
    </div>
  );
}
