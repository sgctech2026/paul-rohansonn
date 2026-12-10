import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ChevronRight, Search as SearchIcon, SearchX, X } from "lucide-react";
import { Ambient, ShowroomCard } from "@/components/showroom";
import { Eyebrow } from "@/components/luxe";
import { COLLECTIONS, PRODUCTS, type Product } from "@/data/products";
import { MISC } from "@/content/misc";
import { DEFAULT_TINT, tintFor, tintVars } from "@/data/tints";

const SUGGESTIONS = MISC.search.suggestions;

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string | undefined } => ({
    q: typeof search["q"] === "string" ? (search["q"] as string) : undefined,
  }),

  head: () => ({
    meta: [
      { title: "Search — Paul Rohanson" },
      {
        name: "description",
        content: "Search Paul Rohanson timepieces by name, reference, or collection.",
      },
      { property: "og:title", content: "Search — Paul Rohanson" },
      {
        property: "og:description",
        content: "Search Paul Rohanson timepieces by name, reference, or collection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

/** Everything a visitor might type to find a watch. */
const haystack = (p: Product) =>
  [p.name, p.ref, p.collection, p.finish, p.strap, p.movement, p.dial, p.markers, p.description]
    .join(" ")
    .toLowerCase();

/** One watch per collection, shown before anything is typed. */
const STARTERS = COLLECTIONS.map((c) => PRODUCTS.find((p) => p.collectionSlug === c.slug)).filter(
  (p): p is Product => Boolean(p),
);

function Page() {
  const { q = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const setQuery = (value: string) => {
    void navigate({ search: { q: value || undefined }, replace: true });
  };

  const term = q.trim().toLowerCase();
  // every word typed has to match somewhere, so "blue echelon" narrows rather than widens
  const words = term.split(/\s+/).filter(Boolean);
  const results = term ? PRODUCTS.filter((p) => words.every((w) => haystack(p).includes(w))) : [];

  return (
    <div className="relative isolate min-h-[70vh] overflow-hidden" style={tintVars(DEFAULT_TINT)}>
      <Ambient tint={DEFAULT_TINT} className="-z-10" />
      <span aria-hidden="true" className="pv-watermark sx-watermark">
        Search
      </span>

      <div className="pr-shell relative pb-24 pt-14 lg:pt-20">
        <div className="pr-container">
          <div className="pv-copy">
            <p className="pv-ref">
              <span aria-hidden="true" className="pv-ref-rule" />
              Find your timepiece
            </p>

            {/* the field is the headline: large type on a single rule */}
            <label htmlFor="search-input" className="sr-only">
              {MISC.search.placeholder}
            </label>
            <div className="sx-field mt-6">
              <SearchIcon size={26} aria-hidden="true" className="sx-field-icon" />
              <input
                id="search-input"
                ref={inputRef}
                type="search"
                autoComplete="off"
                enterKeyHint="search"
                value={q}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={MISC.search.placeholder}
                className="sx-input"
              />
              {q && (
                <button
                  type="button"
                  aria-label={MISC.search.empty.clear}
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="sr-round shrink-0"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
              <span aria-hidden="true" className="sx-field-line" />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="sr-label mr-2">Try</span>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={term === s.toLowerCase()}
                  data-active={term === s.toLowerCase() ? "true" : undefined}
                  onClick={() => setQuery(s)}
                  className="sr-chip px-4"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {!term ? (
            <section aria-labelledby="search-start" className="mt-16 lg:mt-20">
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                <div>
                  <Eyebrow label={MISC.search.prompt} />
                  <h2
                    id="search-start"
                    style={{ fontWeight: 800 }}
                    className="mt-4 font-display text-[26px] uppercase !leading-[0.98] text-pure-white md:text-[34px]"
                  >
                    Or start here
                  </h2>
                </div>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-1 pb-1 text-[11px] uppercase tracking-[0.12em] text-platinum hover:text-[var(--sr-accent)]"
                >
                  {MISC.search.empty.shop} <ChevronRight size={12} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {STARTERS.map((p) => (
                  <ShowroomCard key={p.slug} product={p} />
                ))}
              </div>
            </section>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center py-24 text-center lg:py-32">
              <span className="sx-empty-icon" aria-hidden="true">
                <SearchX size={26} strokeWidth={1.5} />
              </span>
              <h2
                style={{ fontWeight: 800 }}
                className="mt-8 font-display text-[26px] uppercase !leading-[1] text-pure-white md:text-[34px]"
              >
                {MISC.search.empty.heading}
              </h2>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.7] text-silver">
                {MISC.search.empty.body}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/shop" className="sr-btn pv-shine">
                  {MISC.search.empty.shop} <ChevronRight size={14} aria-hidden="true" />
                </Link>
                <button type="button" onClick={() => setQuery("")} className="sr-btn sr-btn-ghost">
                  {MISC.search.empty.clear}
                </button>
              </div>
            </div>
          ) : (
            <section aria-label="Results" className="mt-14 lg:mt-16">
              <p aria-live="polite" className="sx-count">
                <strong>{String(results.length).padStart(2, "0")}</strong>
                {results.length === 1 ? "watch" : "watches"} for “{q.trim()}”
              </p>
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {results.map((p, i) => (
                  <div
                    key={p.slug}
                    className="sx-result"
                    style={{ ...tintVars(tintFor(p.collectionSlug)), ["--i" as string]: i }}
                  >
                    <ShowroomCard product={p} eager={i < 3} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
