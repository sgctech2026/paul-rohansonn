import { useState } from "react";
import { Check, ChevronDown, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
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

function LinkList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="flex flex-col">
      {links.map((l) => (
        <li key={l.label}>
          <Link
            to={l.href}
            className="text-[14px] leading-[2] text-silver underline-offset-4 transition-colors duration-150 ease-out hover:text-platinum hover:underline hover:decoration-electric-purple hover:decoration-1"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {FOOTER.social.map((s) => {
        const Icon = SOCIAL_ICONS[s.label] ?? Instagram;
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-gunmetal bg-rich-black text-silver transition-colors duration-150 ease-out hover:border-electric-purple hover:text-platinum"
          >
            <Icon size={16} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 text-[12px] font-semibold uppercase leading-4 tracking-[0.1em] text-pure-white">
      {children}
    </h2>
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
    <footer className="border-t border-gunmetal bg-obsidian">
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-6 pt-16 md:px-8 md:pb-8 md:pt-20 lg:px-10 lg:pb-12 lg:pt-[120px]">
        <div className="pr-container">
          {/* 1. Brand + newsletter */}
          <div className="grid grid-cols-1 gap-12 border-b border-gunmetal pb-14 md:grid-cols-2 md:pb-20 lg:gap-10 lg:pb-24">
            <div>
              <span className="inline-flex items-center gap-3 text-platinum">
                <img
                  src={IMG.logo}
                  alt="Paul Rohanson"
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <span
                  className="text-[12px] uppercase tracking-[0.16em]"
                  style={{ fontFamily: "Archivo, sans-serif" }}
                >
                  Paul Rohanson
                </span>
              </span>
              <p className="mt-6 max-w-[34ch] text-body text-silver">{FOOTER.tagline}</p>
            </div>

            <div className="pr-news-block">
              <h2
                className="text-h3 tracking-[0.06em] text-pure-white"
                style={{ fontFamily: "Archivo, sans-serif", fontWeight: 600, lineHeight: 1.2 }}
              >
                {FOOTER.newsletter.heading}
              </h2>
              <p className="text-caption mt-2 text-silver">{FOOTER.newsletter.body}</p>

              {joined ? (
                <p className="pr-news-success mt-6 flex items-center gap-2 text-body text-pure-white">
                  <Check size={16} aria-hidden className="text-success" />
                  {FOOTER.newsletter.success}
                </p>
              ) : (
                <form
                  className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-end"
                  onSubmit={onSubmit}
                  noValidate
                  aria-label="Newsletter signup"
                >
                  <div className="w-full xl:max-w-[280px]">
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
                      className="pr-input pr-news-input h-12 w-full"
                    />
                  </div>
                  <button type="submit" className="pr-btn pr-btn-primary h-12 w-full xl:w-auto">
                    {FOOTER.newsletter.button}
                  </button>
                </form>
              )}

              {error && !joined && (
                <p id="footer-email-error" className="text-caption mt-2 text-error">
                  {error}
                </p>
              )}
              {!joined && (
                <p className="mt-2 text-[11px] leading-4 text-ash">{FOOTER.newsletter.consent}</p>
              )}
            </div>

          </div>

          {/* 2. Navigation — desktop / tablet columns */}
          <div className="hidden grid-cols-3 gap-10 py-14 md:grid lg:grid-cols-5">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <ColumnHeading>{col.heading}</ColumnHeading>
                <LinkList links={col.links} />
              </div>
            ))}
            <div>
              <ColumnHeading>Social</ColumnHeading>
              <SocialLinks />
            </div>
          </div>

          {/* 2b. Navigation — mobile accordions, social stays visible above */}
          <div className="md:hidden">
            <div className="py-8">
              <ColumnHeading>Social</ColumnHeading>
              <SocialLinks />
            </div>
            {COLUMNS.map((col) => {
              const isOpen = open === col.heading;
              const panelId = `footer-panel-${col.heading.replace(/\s+/g, "-").toLowerCase()}`;
              return (
                <div key={col.heading} className="border-t border-gunmetal">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : col.heading)}
                    className="flex w-full items-center justify-between py-4 text-left"
                  >
                    <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-pure-white">
                      {col.heading}
                    </span>
                    <ChevronDown
                      size={18}
                      className={cn(
                        "text-silver transition-transform duration-200 ease-out",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <div id={panelId} hidden={!isOpen} className="pb-6">
                    <LinkList links={col.links} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3. Payment methods */}
          <div className="border-t border-gunmetal py-8">
            <p className="text-[11px] leading-4 tracking-[0.1em] text-ash">{FOOTER.paymentsLabel}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {FOOTER.payments.map((p) => (
                <span
                  key={p}
                  className="inline-flex h-8 items-center rounded-[2px] border border-gunmetal bg-rich-black px-3 text-[11px] leading-4 text-silver"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* 4. Bottom bar — these links duplicate the LEGAL column and share the
              same stand-in destinations. */}
          <div className="flex flex-col gap-4 border-t border-gunmetal py-8 md:flex-row md:items-center md:justify-between">
            <p className="text-[12px] leading-5 text-silver">{FOOTER.copyright}</p>
            <div className="flex flex-wrap gap-6">
              {FOOTER.bottomLinks.map((l) => (
                <Link
                  key={l.label}
                  to={l.href}
                  className="text-[12px] leading-5 text-silver transition-colors duration-150 ease-out hover:text-platinum"
                >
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
