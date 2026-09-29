import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Heart, Menu, Search, ShoppingBag, Star, Truck, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/cart";
import { cn } from "@/lib/utils";
import { FOOTER } from "@/content/footer";
import { IMG } from "@/data/images";
import { COLLECTION_MENU } from "@/content/collection-menu";
import { Button } from "@/components/ui/button";


const NAV = [
  { label: "Home", to: "/" },
  { label: "Collection", to: "/collection" },
  { label: "About", to: "/about" },
  { label: "Journal", to: "/journal" },
  { label: "Support", to: "/contact" },
] as const;

function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("pr-wordmark inline-flex items-center gap-3", className)}>
      <img
        src={IMG.logo}
        alt=""
        aria-hidden
        width={28}
        height={28}
        className="h-7 w-7 shrink-0 object-contain"
      />
      <span className="font-display text-[15px] uppercase tracking-[0.18em] text-platinum">
        Paul Rohanson
      </span>
    </span>
  );
}

export function SiteHeader() {
  const { itemCount } = useCart();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);
  const [markHover, setMarkHover] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [panelMounted, setPanelMounted] = useState(false);
  const [collectionExpanded, setCollectionExpanded] = useState(false);
  const [motionReduced, setMotionReduced] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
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
    setDrawerOpen(false);
    setCollectionExpanded(false);
    setCollectionOpen(false);
    setPanelMounted(false);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const closeOnMobile = () => {
      if (!media.matches) {
        setCollectionOpen(false);
        setPanelMounted(false);
      }
    };
    media.addEventListener("change", closeOnMobile);
    return () => media.removeEventListener("change", closeOnMobile);
  }, []);

  const clearTimer = (timer: React.RefObject<ReturnType<typeof setTimeout> | null>) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const showPanel = (focusRow = false) => {
    clearTimer(openTimer);
    clearTimer(closeTimer);
    clearTimer(exitTimer);
    setPanelMounted(true);
    setCollectionOpen(true);
    if (focusRow) requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus());
  };

  const hidePanel = (restoreFocus = false) => {
    clearTimer(openTimer);
    clearTimer(closeTimer);
    setCollectionOpen(false);
    clearTimer(exitTimer);
    exitTimer.current = setTimeout(() => setPanelMounted(false), motionReduced ? 0 : 200);
    if (restoreFocus) navButtonRef.current?.focus();
  };

  const scheduleOpen = () => {
    clearTimer(closeTimer);
    if (collectionOpen) return;
    clearTimer(openTimer);
    openTimer.current = setTimeout(() => showPanel(), 120);
  };
  const scheduleClose = () => {
    clearTimer(openTimer);
    clearTimer(closeTimer);
    closeTimer.current = setTimeout(() => hidePanel(), 260);
  };

  useEffect(() => {
    if (!collectionOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); hidePanel(true); return; }
      if (event.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a[href]'));
      if (!nodes.length) return;
      if (!panelRef.current.contains(document.activeElement)) {
        event.preventDefault();
        nodes[0]?.focus();
      } else if (event.shiftKey && document.activeElement === nodes[0]) {
        event.preventDefault(); nodes[nodes.length - 1]?.focus();
      } else if (!event.shiftKey && document.activeElement === nodes[nodes.length - 1]) {
        event.preventDefault(); nodes[0]?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) hidePanel();
    };
    const onScroll = () => hidePanel();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [collectionOpen, motionReduced]);

  useEffect(() => () => {
    [openTimer, closeTimer, exitTimer].forEach((timer) => {
      if (timer.current) clearTimeout(timer.current);
    });
  }, []);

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
    <header ref={headerRef} className="sticky top-0 z-50">
      <div className="pr-announce" data-collapsed={scrolled ? "true" : undefined}>
        <div className="pr-shell flex h-8 items-center justify-between gap-4 text-[13px] tracking-[0.06em] text-silver">
          <span className="inline-flex items-center gap-2">
            <Truck size={14} aria-hidden className="shrink-0" />
            <span className="hidden sm:inline">{FOOTER.announcement}</span>
            <span className="sm:hidden">Free shipping over ₱7,500</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="hidden sm:inline">Cash on delivery available</span>
            <span className="inline-flex gap-0.5 text-gold" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={10} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
          </span>
        </div>
      </div>

      <div
        className={cn(
          "pr-header-bar",
          (overHero && !collectionOpen)
            ? "border-b border-transparent bg-transparent"
            : scrolled
              ? "pr-header-rest border-b border-hairline bg-obsidian/94 backdrop-blur-[16px]"
              : "pr-header-rest border-b border-hairline bg-obsidian",
        )}
        data-wash={markHover ? "bright" : undefined}
      >
        {/* Desktop / tablet */}
        <div
          className={cn(
            "pr-shell hidden items-center justify-between transition-[height] duration-200 ease-out lg:flex",
            "h-[72px]",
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

          <nav aria-label="Main" className="pr-nav flex items-center gap-9">
            {NAV.map((item) => item.to === "/collection" ? (
              <Button
                key={item.to}
                ref={navButtonRef}
                type="button"
                variant="ghost"
                aria-expanded={collectionOpen}
                aria-controls="collection-mega-menu"
                data-active={collectionOpen || isActive(item.to) ? "true" : undefined}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") scheduleOpen(); }}
                onPointerLeave={(event) => { if (event.pointerType === "mouse") scheduleClose(); }}
                onClick={() => showPanel(true)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") { event.preventDefault(); showPanel(true); }
                }}
                className={cn("pr-collection-trigger h-auto rounded-none bg-transparent p-0 text-[15px] font-normal tracking-[0.06em] shadow-none hover:bg-transparent hover:text-platinum", collectionOpen || isActive(item.to) ? "text-platinum underline decoration-gold decoration-1 underline-offset-[8px]" : "text-silver")}
              >Collection</Button>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                data-active={isActive(item.to) ? "true" : undefined}
                className={cn("text-[15px] tracking-[0.06em]", isActive(item.to) ? "text-platinum underline decoration-gold decoration-1 underline-offset-[8px]" : "pr-link text-silver hover:text-platinum")}
              >{item.label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-6 text-silver">
            <Link to="/search" aria-label="Search" className="pr-icon-btn">
              <Search size={18} />
            </Link>
            <Link to="/account" aria-label="Account" className="pr-icon-btn">
              <User size={18} />
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" className="pr-icon-btn">
              <Heart size={18} />
            </Link>
            <Link to="/cart" aria-label={`Cart, ${itemCount} items`} className="pr-icon-btn relative">
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <span
                  key={`d-${bumpKey}`}
                  className={cn(
                     "absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-gold text-[13px] leading-none text-obsidian",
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
        <div className="pr-shell flex h-14 items-center justify-between lg:hidden">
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
                     "absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-gold text-[13px] leading-none text-obsidian",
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

      {panelMounted && (
        <div
          id="collection-mega-menu"
          ref={panelRef}
          role="menu"
          aria-label="Collections"
          data-open={collectionOpen}
          className="pr-mega absolute left-0 top-full hidden w-full border-b border-hairline bg-obsidian/98 backdrop-blur-[20px] lg:block"
          onPointerEnter={() => clearTimer(closeTimer)}
          onPointerLeave={(event) => { if (event.pointerType === "mouse") scheduleClose(); }}
        >
          <div className="pr-mega-inner mx-auto max-w-[1440px] px-16 pb-12 pt-[72px] max-[1279px]:px-12">
            <div className="pr-mega-grid mx-auto grid">
              {COLLECTION_MENU.map((collection) => (
                <Link key={collection.slug} role="menuitem" to="/collection/$slug" params={{ slug: collection.slug }} className="pr-mega-item group block min-w-0 text-center">
                  <span className="block aspect-[4/5] w-full overflow-hidden">
                    <img src={collection.tile} alt="" aria-hidden="true" className="pr-mega-photo h-full w-full object-cover" />
                  </span>
                  <span className="pr-mega-label mt-7 block text-[15px] uppercase tracking-[0.12em] text-platinum">{collection.name}</span>
                  <span className="mt-2 block text-[13px] text-silver">{collection.count} Watches</span>
                </Link>
              ))}
            </div>
            <div className="mt-14 text-center"><Link role="menuitem" to="/shop" className="pr-mega-view-all inline-block border-b border-gold pb-[6px] text-[15px] text-platinum">View all</Link></div>
          </div>
        </div>
      )}

      {drawerOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="pr-drawer fixed inset-0 z-50 flex h-dvh w-full flex-col overflow-y-auto bg-obsidian px-5 py-4 lg:hidden"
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
            {NAV.map((item, i) => item.to === "/collection" ? (
              <div key={item.to} className="border-b border-hairline">
                <Button type="button" variant="ghost" aria-expanded={collectionExpanded} aria-controls="mobile-collections" onClick={() => setCollectionExpanded((value) => !value)} className="pr-drawer-item flex h-auto w-full justify-between rounded-none px-0 py-4 text-left text-h3 font-normal text-silver shadow-none hover:bg-transparent hover:text-platinum">
                  Collection <ChevronDown size={18} aria-hidden className={cn("text-gold transition-transform", collectionExpanded && "rotate-180")} />
                </Button>
                {collectionExpanded && <div id="mobile-collections" className="pb-4 pl-3">
                  {COLLECTION_MENU.map((collection) => (
                    <Link key={collection.slug} to="/collection/$slug" params={{ slug: collection.slug }} className="flex items-center gap-4 border-b border-hairline py-3 text-platinum">
                      <img src={collection.tile} width={48} height={48} alt="" aria-hidden="true" className="h-12 w-12 border border-hairline object-cover" />
                      <span>{collection.name}<span className="block text-[14px] text-silver">{collection.count} Watches</span></span>
                    </Link>
                  ))}
                   <Link to="/shop" className="flex items-center justify-between py-4 text-[15px] text-platinum">View all <ArrowRight size={16} aria-hidden className="text-gold" /></Link>
                </div>}
              </div>
            ) : (
              <Link key={item.to} to={item.to} style={{ animationDelay: `${i * 40}ms` }} className={cn("pr-drawer-item text-h3 border-b border-hairline py-4", isActive(item.to) ? "text-pure-white" : "text-silver")}>{item.label}</Link>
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
