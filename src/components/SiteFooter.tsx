import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { FOOTER, type FooterLink } from "@/content/footer";
import { IMG } from "@/data/images";

const COLUMNS = FOOTER.columns;

const SOCIAL_ICONS: Record<string, typeof Instagram> = {
  Instagram,
  YouTube: Youtube,
  Facebook,
  X: Twitter,
};

/** Only profiles that have a real link (see footer.ts). */
const SOCIALS = FOOTER.social.filter((s) => s.href !== "#");

function LinkList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {links.map((l) => (
        <li key={l.label}>
          <Link to={l.href} className="ft-link">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SocialLinks() {
  if (SOCIALS.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {SOCIALS.map((s) => {
        const Icon = SOCIAL_ICONS[s.label] ?? Instagram;
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} (opens in a new tab)`}
            className="ft-social"
          >
            <Icon size={16} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

/**
 * Footer, in the showroom style: brand and newsletter on one line, link
 * columns on a hairline grid, a quiet base line with payments and legal.
 * Phones fold the link columns into accordions.
 */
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
    <footer className="ft">
      {/* same edges as the navbar and the page content */}
      <div className="pr-shell">
        <div>
          {/* 1. Brand + newsletter */}
          <div className="grid grid-cols-1 gap-12 pb-14 pt-16 lg:grid-cols-12 lg:gap-14 lg:pb-20 lg:pt-24">
            <div className="lg:col-span-5">
              <Link
                to="/"
                aria-label="Paul Rohanson home"
                className="inline-flex items-center gap-3"
              >
                <span
                  aria-hidden="true"
                  className="pr-logo h-11 w-11 shrink-0 rounded-full"
                  style={{ backgroundImage: `url("${IMG.logo}")`, backgroundSize: "cover" }}
                />
                <span className="ft-wordmark">Paul Rohanson</span>
              </Link>
              <p className="mt-6 max-w-[30ch] font-display text-[22px] leading-[1.3] text-pure-white md:text-[26px]">
                {FOOTER.tagline}
              </p>
              <div className="mt-8">
                <SocialLinks />
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="pv-eyebrow">
                {FOOTER.newsletter.heading}
                <span aria-hidden="true" className="pv-eyebrow-rule" />
              </p>
              <p className="mt-3 text-[15px] leading-[1.7] text-silver">{FOOTER.newsletter.body}</p>

              {joined ? (
                <p className="mt-7 flex items-center gap-3 text-[15px] text-pure-white">
                  <span className="ft-ok" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {FOOTER.newsletter.success}
                </p>
              ) : (
                <form
                  className="ft-news mt-7"
                  onSubmit={onSubmit}
                  noValidate
                  aria-label="Newsletter signup"
                >
                  <label htmlFor="footer-email" className="sr-only">
                    {FOOTER.newsletter.placeholder}
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? "footer-email-error" : undefined}
                    placeholder={FOOTER.newsletter.placeholder}
                    className="ft-news-input"
                  />
                  <button type="submit" className="sr-btn h-11 shrink-0 px-5">
                    {FOOTER.newsletter.button}
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </form>
              )}
              {error && !joined && (
                <p id="footer-email-error" className="ct-error">
                  {error}
                </p>
              )}
              {!joined && <p className="mt-3 text-[12px] text-ash">{FOOTER.newsletter.consent}</p>}
            </div>
          </div>

          {/* 2. Link columns — desktop / tablet */}
          <div className="hidden gap-10 border-t border-white/[0.07] py-14 md:grid md:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="ft-heading">{col.heading}</h2>
                <LinkList links={col.links} />
              </div>
            ))}
          </div>

          {/* 2b. Link columns — phone accordions */}
          <div className="border-t border-white/[0.07] md:hidden">
            {COLUMNS.map((col) => {
              const isOpen = open === col.heading;
              const panelId = `footer-panel-${col.heading.replace(/\s+/g, "-").toLowerCase()}`;
              return (
                <div key={col.heading} className="border-b border-white/[0.07]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : col.heading)}
                    className="flex w-full items-center justify-between py-4 text-left"
                  >
                    <span className="ft-heading !mb-0">{col.heading}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={cn(
                        "text-silver transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <div id={panelId} hidden={!isOpen} className="pb-5">
                    <LinkList links={col.links} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3. Base line: copyright, payments, legal */}
          <div className="flex flex-col gap-5 border-t border-white/[0.07] py-8 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-[12px] text-ash">{FOOTER.copyright}</p>
            <div className="flex flex-wrap items-center gap-2" aria-label={FOOTER.paymentsLabel}>
              <span className="mr-1 text-[10px] uppercase tracking-[0.16em] text-ash">
                {FOOTER.paymentsLabel}
              </span>
              {FOOTER.payments.map((p) => (
                <span key={p} className="ft-pay">
                  {p}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-5">
              {FOOTER.bottomLinks.map((l) => (
                <Link key={l.label} to={l.href} className="ft-link text-[12px]">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
