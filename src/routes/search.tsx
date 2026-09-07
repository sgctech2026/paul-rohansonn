import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Search as SearchIcon, SearchX, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { MISC } from "@/content/misc";

const SUGGESTIONS = MISC.search.suggestions;

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string | undefined } => ({
    q: typeof search["q"] === "string" ? (search["q"] as string) : undefined,
  }),

  head: () => ({
    meta: [
      { title: "Search — Paul Rohanson" },
      { name: "description", content: "Search Paul Rohanson timepieces by name, reference, or collection." },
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

function Page() {
  const { q = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const setQuery = (value: string) => {
    void navigate({ search: { q: value }, replace: true });
  };

  const term = q.trim().toLowerCase();
  const results = term
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.ref.toLowerCase().includes(term) ||
          p.collection.toLowerCase().includes(term),
      )
    : [];

  return (
    <div className="pr-shell">
      <div className="pr-container pt-24">
        <label htmlFor="search-input" className="sr-only">
          {MISC.search.placeholder}
        </label>
        <div className="relative">
          <SearchIcon
            size={20}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ash"
          />
          <input
            id="search-input"
            ref={inputRef}
            type="search"
            autoComplete="off"
            value={q}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={MISC.search.placeholder}
            className="h-14 w-full rounded-[2px] border border-gunmetal bg-transparent pl-12 pr-4 text-body text-pure-white placeholder:text-ash focus:border-electric-purple focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-purple"
          />
        </div>

        {!term ? (
          <div className="py-24">
            <p className="text-body text-ash">{MISC.search.prompt}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="h-9 rounded-[2px] border border-gunmetal px-4 text-caption text-silver hover:text-platinum focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-purple"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center py-40 text-center">
            <div className="flex h-16 w-16 items-center justify-center border border-gunmetal">
              <SearchX size={32} strokeWidth={1.5} aria-hidden="true" className="text-ash" />
            </div>
            <h3 className="text-h3 pr-heading mt-8 text-platinum">{MISC.search.empty.heading}</h3>
            <p className="text-body mt-3 text-silver">{MISC.search.empty.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button type="button" onClick={() => setQuery("")} className="pr-btn pr-btn-secondary">
                {MISC.search.empty.clear}
              </button>
              <Link to="/shop" className="pr-btn pr-btn-primary">
                {MISC.search.empty.shop}
              </Link>
            </div>
          </div>
        ) : (
          <div className="py-12">
            <p aria-live="polite" className="text-caption text-silver">
              {results.length} {results.length === 1 ? "result" : "results"}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3">
              {results.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
