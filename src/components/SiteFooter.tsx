import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { FOOTER, type FooterLink } from "@/content/footer";

const COLUMNS = FOOTER.columns;

function LinkList({ links }: { links: FooterLink[] }) {
  return (
    <div className="flex flex-col gap-3">
      {links.map((l) => (
        <Link key={l.label} to={l.href} className="text-caption text-silver hover:text-platinum">
          {l.label}
        </Link>
      ))}
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="flex gap-3">
      {FOOTER.social.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gunmetal text-[10px] text-silver hover:text-platinum"
        >
          {s.label.slice(0, 1)}
        </a>
      ))}
    </div>
  );
}

export function SiteFooter() {
  const [open, setOpen] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(FOOTER.newsletter.error);
      return;
    }
    setError(null);
    setJoined(true);
  };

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
              <h2 className="text-caption pr-heading font-medium text-platinum">
                {FOOTER.newsletter.heading}
              </h2>
              <p className="text-caption mt-2 text-silver">{FOOTER.newsletter.body}</p>
              {joined ? (
                <p className="mt-6 text-body text-platinum">{FOOTER.newsletter.success}</p>
              ) : (
                <form className="mt-6 flex items-end gap-4" onSubmit={onSubmit} noValidate aria-label="Newsletter signup">
                  <div className="flex-1">
                    <label htmlFor="footer-email" className="sr-only">
                      {FOOTER.newsletter.placeholder}
                    </label>
                    <input
                      id="footer-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? "footer-email-error" : undefined}
                      placeholder={FOOTER.newsletter.placeholder}
                      className="pr-input w-full"
                    />
                  </div>
                  <button type="submit" className="pr-btn pr-btn-primary h-10">
                    {FOOTER.newsletter.button}
                  </button>
                </form>
              )}
              {error && !joined && (
                <p id="footer-email-error" className="text-caption mt-2 text-error">
                  {error}
                </p>
              )}
              {!joined && <p className="text-caption mt-2 text-ash">{FOOTER.newsletter.consent}</p>}
            </div>
          </div>

          {/* Row 2 — desktop columns */}
          <div className="hidden grid-cols-2 gap-10 border-t border-hairline py-14 md:grid md:grid-cols-5">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="text-caption pr-heading mb-6 font-medium text-platinum">{col.heading}</h2>
                <LinkList links={col.links} />
              </div>
            ))}
            <div>
              <h2 className="text-caption pr-heading mb-6 font-medium text-platinum">Social</h2>
              <SocialLinks />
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
                    <span className="pr-heading">{col.heading}</span>
                    <ChevronDown
                      size={18}
                      className={cn("text-silver transition-transform duration-200 ease-out", isOpen && "rotate-180")}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6">
                      <LinkList links={col.links} />
                    </div>
                  )}
                </div>
              );
            })}
            <div className="py-6">
              <h2 className="text-caption pr-heading mb-4 font-medium text-platinum">Social</h2>
              <SocialLinks />
            </div>
          </div>

          {/* Row 3 */}
          <div className="flex flex-col gap-6 border-t border-hairline py-8 md:flex-row md:items-center md:justify-between">
            <p className="text-caption text-silver">{FOOTER.copyright}</p>
            <div className="flex gap-3">
              {FOOTER.payments.map((p) => (
                <div key={p} className="flex flex-col items-center gap-1">
                  <span className="h-[30px] w-12 border border-gunmetal" aria-hidden="true" />
                  <span className="text-[11px] leading-4 text-ash">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
