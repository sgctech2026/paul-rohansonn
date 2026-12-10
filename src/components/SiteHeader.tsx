import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/cart";
import { cn } from "@/lib/utils";
import { FOOTER } from "@/content/footer";
import { IMG } from "@/data/images";
import { COLLECTIONS } from "@/data/products";
import { DEFAULT_TINT, tintFor, tintVars } from "@/data/tints";

// new key: the ticker replaced the old shipping line, so show it again even to
// visitors who dismissed that one
const ANNOUNCEMENT_KEY = "pr_ticker_dismissed";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Collection", to: "/collection" },
  { label: "About", to: "/about" },
  { label: "Heritage", to: "/heritage" },
] as const;

function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("pr-wordmark inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className="pr-logo h-9 w-9 shrink-0"
        style={{ backgroundImage: `url("${IMG.logo}")` }}
      />
      <span
        className="font-display text-[11px] font-600 uppercase tracking-[0.16em]"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        Paul Rohanson
      </span>
    </span>
  );
}

export function SiteHeader() {
  const { itemCount } = useCart();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [announceOpen, setAnnounceOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);
  const [markHover, setMarkHover] = useState(false);
  const prevCount = useRef(itemCount);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (itemCount > prevCount.current) setBumpKey((k) => k + 1);
    prevCount.current = itemCount;
  }, [itemCount]);

  useEffect(() => {
    // Collapsing the announcement bar and the taller nav row shortens the
    // header by ~52px, which moves the page under the reader. With a single
    // threshold that can flip it straight back (the navbar "shakes"), so it
    // collapses past 140px and only reopens near the very top.
    const onScroll = () => setScrolled((was) => (was ? window.scrollY > 24 : window.scrollY > 140));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (localStorage.getItem(ANNOUNCEMENT_KEY) !== "1") setAnnounceOpen(true);
  }, []);

  const dismissAnnouncement = () => {
    setAnnounceOpen(false);
    localStorage.setItem(ANNOUNCEMENT_KEY, "1");
  };

  useEffect(() => setDrawerOpen(false), [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
      if (e.key === "Tab" && drawerRef.current) {
        const nodes = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        );
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    drawerRef.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const overHero =
    !scrolled &&
    (pathname === "/" || pathname === "/heritage" || /^\/collection\/[^/]+$/.test(pathname));

  const isActive = (to: string) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <header className="sticky top-0 z-50">
      {announceOpen && (
        <div className="pr-announce" data-collapsed={scrolled ? "true" : undefined}>
          <div className="relative flex h-8 items-center md:h-9">
            {/* looping ticker: the list twice in one track, slid by half its width */}
            <div className="pr-ticker" role="marquee" aria-label="Paul Rohanson promises">
              <div className="pr-ticker-track">
                {[0, 1].map((copy) => (
                  <ul key={copy} className="pr-ticker-list" aria-hidden={copy === 1}>
                    {FOOTER.ticker.map((line) => (
                      <li key={line} className="pr-announce-text">
                        <span aria-hidden="true" className="pr-ticker-dot" />
                        {line}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
            <button
              type="button"
              aria-label="Dismiss announcement"
              onClick={dismissAnnouncement}
              className="pr-announce-x absolute right-4 md:right-5"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      <div
        className={cn(
          "pr-header-bar",
          overHero
            ? "border-b border-transparent bg-transparent"
            : scrolled
              ? "pr-header-rest border-b border-hairline bg-obsidian/92 backdrop-blur-[16px]"
              : "pr-header-rest border-b border-hairline bg-obsidian",
        )}
        data-wash={markHover ? "bright" : undefined}
      >
        {/* Desktop / tablet */}
        <div
          className={cn(
            "pr-shell relative hidden items-center justify-between transition-[height] duration-200 ease-out md:flex",
            scrolled ? "h-16" : "h-20",
          )}
        >
          <Link
            to="/"
            aria-label="Paul Rohanson home"
            onMouseEnter={() => setMarkHover(true)}
            onMouseLeave={() => setMarkHover(false)}
          >
            <Logo />
          </Link>

          <nav
            aria-label="Main"
            className="pr-nav flex items-center gap-4 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:gap-9"
          >
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                data-active={isActive(item.to) ? "true" : undefined}
                className={cn(
                  "text-[11px] font-500 uppercase tracking-[0.16em]",
                  isActive(item.to)
                    ? "text-pure-white underline decoration-electric-purple decoration-2 underline-offset-[6px]"
                    : "pr-link text-silver hover:text-platinum",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/search" aria-label="Search" className="sr-round">
              <Search size={16} />
            </Link>
            <Link to="/cart" aria-label={`Cart, ${itemCount} items`} className="sr-round relative">
              <ShoppingBag size={16} />
              {itemCount > 0 && (
                <span
                  key={`d-${bumpKey}`}
                  className={cn(
                    "absolute -right-1 -top-1 flex h-[16px] w-[16px] items-center justify-center rounded-full bg-electric-purple text-[11px] leading-none text-pure-white",
                    bumpKey > 0 && "pr-badge-pop",
                  )}
                >
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile */}
        <div className="pr-shell flex h-14 items-center justify-between md:hidden">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            className="pr-icon-btn"
          >
            <Menu size={24} />
          </button>
          <Link to="/" aria-label="Paul Rohanson home">
            <Logo />
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/search" aria-label="Search" className="pr-icon-btn">
              <Search size={22} />
            </Link>
            <Link
              to="/cart"
              aria-label={`Cart, ${itemCount} items`}
              className="pr-icon-btn relative"
            >
              <ShoppingBag size={22} />
              {itemCount > 0 && (
                <span
                  key={`m-${bumpKey}`}
                  className={cn(
                    "absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-electric-purple text-[11px] leading-none text-pure-white",
                    bumpKey > 0 && "pr-badge-pop",
                  )}
                >
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {drawerOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="pr-drawer mn-drawer fixed inset-0 z-50 flex h-dvh w-full flex-col md:hidden"
          style={tintVars(DEFAULT_TINT)}
        >
          <div aria-hidden="true" className="mn-glow" />
          <span aria-hidden="true" className="mn-watermark">
            Menu
          </span>

          <div className="relative flex h-14 shrink-0 items-center justify-between px-5">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="sr-round"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative flex flex-1 flex-col overflow-y-auto px-5 pb-6">
            {/* main pages: large numbered links */}
            <nav aria-label="Mobile" className="mt-4 flex flex-col">
              {NAV.map((item, i) => (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive(item.to) ? "page" : undefined}
                  data-active={isActive(item.to) ? "true" : undefined}
                  style={{ animationDelay: `${60 + i * 60}ms` }}
                  className="pr-drawer-item mn-link"
                >
                  <span className="mn-link-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mn-link-label">{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* collections: one tinted pill each */}
            <div
              className="pr-drawer-item mt-8 text-center"
              style={{ animationDelay: `${60 + NAV.length * 60}ms` }}
            >
              <p className="sr-label">Collections</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {COLLECTIONS.map((c) => (
                  <Link
                    key={c.slug}
                    to="/collection/$slug"
                    params={{ slug: c.slug }}
                    className="mn-pill"
                    style={tintVars(tintFor(c.slug))}
                  >
                    <span aria-hidden="true" className="mn-pill-dot" />
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* bottom: quick actions, help links, motto */}
            <div
              className="pr-drawer-item mt-auto pt-10"
              style={{ animationDelay: `${120 + NAV.length * 60}ms` }}
            >
              <div className="grid grid-cols-2 gap-3">
                <Link to="/search" className="sr-btn sr-btn-ghost justify-center">
                  <Search size={14} aria-hidden="true" /> Search
                </Link>
                <Link to="/cart" className="sr-btn justify-center">
                  <ShoppingBag size={14} aria-hidden="true" /> Cart
                  {itemCount > 0 ? ` (${itemCount})` : ""}
                </Link>
              </div>
              <div className="mt-6 flex flex-col items-center gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex gap-6 text-[11px] uppercase tracking-[0.14em] text-silver">
                  <Link to="/contact" className="hover:text-platinum">
                    Contact
                  </Link>
                  <Link to="/warranty-service" className="hover:text-platinum">
                    Warranty
                  </Link>
                </div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-ash">Own your time</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
