import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, Truck, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/cart";
import { cn } from "@/lib/utils";
import { FOOTER } from "@/content/footer";
import { IMG } from "@/data/images";

const ANNOUNCEMENT_KEY = "pr_announcement_dismissed";

const NAV = [
  { label: "Shop", to: "/shop" },
  { label: "Collection", to: "/collection" },
  { label: "About", to: "/about" },
  { label: "Heritage", to: "/heritage" },
  { label: "Journal", to: "/journal" },
] as const;

function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("pr-wordmark inline-flex items-center gap-3", className)}>
      <img
        src={IMG.logo}
        alt=""
        aria-hidden
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 object-contain"
      />
      <span
        className="font-display text-[11px] font-600 uppercase tracking-[0.16em]"
        style={{ fontFamily: "Archivo, sans-serif" }}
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
    const onScroll = () => setScrolled(window.scrollY > 80);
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
        <div
          className="pr-announce"
          data-collapsed={scrolled ? "true" : undefined}
        >
          <div className="relative flex h-8 items-center justify-center px-4 md:h-9 md:px-8">
            <Link
              to="/shop"
              className="pr-announce-link inline-flex items-center gap-2"
              aria-label="Free insured shipping on orders over ₱7,500.00. Shop now"
            >
              <Truck size={14} aria-hidden className="shrink-0 text-white/80" />
              <span className="pr-announce-text hidden whitespace-nowrap sm:inline">
                {FOOTER.announcement}
              </span>
              <span className="pr-announce-text whitespace-nowrap sm:hidden">
                Free shipping over ₱7,500.00
              </span>
            </Link>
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
            "pr-shell hidden items-center justify-between transition-[height] duration-200 ease-out md:flex",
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

          <nav aria-label="Main" className="pr-nav flex items-center gap-10">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                data-active={isActive(item.to) ? "true" : undefined}
                className={cn(
                  "text-[14px]",
                  isActive(item.to)
                    ? "text-pure-white underline decoration-electric-purple decoration-2 underline-offset-[6px]"
                    : "pr-link text-silver hover:text-platinum",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <Link to="/search" aria-label="Search" className="pr-icon-btn">
              <Search size={24} />
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" className="pr-icon-btn">
              <Heart size={24} />
            </Link>
            <Link to="/account" aria-label="Account" className="pr-icon-btn">
              <User size={24} />
            </Link>
            <Link to="/cart" aria-label={`Cart, ${itemCount} items`} className="pr-icon-btn relative">
              <ShoppingBag size={24} />
              {itemCount > 0 && (
                <span
                  key={`d-${bumpKey}`}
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
            <Link to="/cart" aria-label={`Cart, ${itemCount} items`} className="pr-icon-btn relative">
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
          className="pr-drawer fixed inset-0 z-50 flex h-dvh w-full flex-col bg-obsidian px-5 py-4 md:hidden"
        >
          <div className="pr-header-rest -mx-5 flex items-center justify-between px-5 pb-4">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="pr-icon-btn"
            >
              <X size={24} />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-8 flex flex-col">
            {NAV.map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                style={{ animationDelay: `${i * 40}ms` }}
                className={cn(
                  "pr-drawer-item text-h3 border-b border-hairline py-4",
                  isActive(item.to) ? "text-pure-white" : "text-silver",
                )}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-6 flex flex-col border-t border-hairline pt-6">
              <Link to="/account" className="py-3 text-body text-silver">
                Account
              </Link>
              <Link to="/wishlist" className="py-3 text-body text-silver">
                Wishlist
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
