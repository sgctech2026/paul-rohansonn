import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { WireText } from "@/components/wire";
import { cn } from "@/lib/utils";

const COLUMNS = [
  { heading: "Shop", links: 4 },
  { heading: "About", links: 4 },
  { heading: "Customer Care", links: 4 },
  { heading: "Legal", links: 4 },
] as const;

function LinkBars({ count }: { count: number }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <WireText key={i} lines={1} width={`${70 - i * 8}%`} />
      ))}
    </div>
  );
}

export function SiteFooter() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <footer className="border-t border-hairline bg-obsidian pt-24">
      <div className="pr-shell">
        <div className="pr-container">
          {/* Row 1 */}
          <div className="flex flex-col gap-10 pb-14 md:flex-row md:items-start md:justify-between">
            <span
              className="inline-flex h-7 w-[140px] items-center justify-center border border-gunmetal text-[11px] uppercase tracking-[0.08em] text-platinum"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              PAUL ROHANSON
            </span>
            <div className="w-full max-w-[420px]">
              <WireText lines={1} width="80%" />
              <form
                className="mt-6 flex items-end gap-4"
                onSubmit={(e) => e.preventDefault()}
                aria-label="Newsletter signup"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Email address"
                  className="pr-input w-full flex-1"
                />
                <button type="submit" className="pr-btn pr-btn-primary h-10">
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Row 2 — desktop columns */}
          <div className="hidden grid-cols-2 gap-10 border-t border-hairline py-14 md:grid md:grid-cols-5">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="text-caption mb-6 font-medium text-platinum">{col.heading}</h2>
                <LinkBars count={col.links} />
              </div>
            ))}
            <div>
              <h2 className="text-caption mb-6 font-medium text-platinum">Social</h2>
              <div className="flex gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="h-8 w-8 rounded-full border border-gunmetal" aria-hidden="true" />
                ))}
              </div>
            </div>
          </div>

          {/* Row 2 — mobile accordions */}
          <div className="border-t border-hairline md:hidden">
            {COLUMNS.map((col) => {
              const isOpen = open === col.heading;
              return (
                <div key={col.heading} className="border-b border-hairline">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : col.heading)}
                    className="flex w-full items-center justify-between py-4 text-left text-body text-platinum"
                  >
                    {col.heading}
                    <ChevronDown
                      size={18}
                      className={cn("text-silver transition-transform duration-200 ease-out", isOpen && "rotate-180")}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6">
                      <LinkBars count={col.links} />
                    </div>
                  )}
                </div>
              );
            })}
            <div className="py-6">
              <h2 className="text-caption mb-4 font-medium text-platinum">Social</h2>
              <div className="flex gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="h-8 w-8 rounded-full border border-gunmetal" aria-hidden="true" />
                ))}
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className="flex flex-col gap-6 border-t border-hairline py-8 md:flex-row md:items-center md:justify-between">
            <WireText lines={1} width="220px" />
            <div className="flex gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="h-[30px] w-12 border border-gunmetal" aria-hidden="true" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
