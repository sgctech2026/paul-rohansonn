import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Heart, Menu, Search, ShoppingBag, Star, Truck, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/cart";
import { cn } from "@/lib/utils";
import { FOOTER } from "@/content/footer";
import { IMG } from "@/data/images";
import { COLLECTION_MENU } from "@/content/collection-menu";
import { ABOUT_PANEL, COLLECTION_PANEL, NAV_ITEMS, SHOP_PANEL, SUPPORT_PANEL, type NavKey } from "@/content/nav";
import { Button } from "@/components/ui/button";

function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("pr-wordmark inline-flex items-center gap-3", className)}>
      <img src={IMG.logo} alt="" aria-hidden width={28} height={28} className="h-7 w-7 shrink-0 object-contain" />
      <span className="font-display text-[15px] uppercase tracking-[0.18em] text-platinum">Paul Rohanson</span>
    </span>
  );
}

const PANEL_ID = (key: NavKey) => `nav-panel-${key}`;

function PanelCta({ to, label }: { to: "/collection" | "/shop" | "/about"; label: string }) {
  return (
    <Link role="menuitem" to={to} className="pr-panel-cta inline-flex items-center gap-2 border-b border-gold pb-[6px] text-[15px] text-platinum">
      {label} <ArrowRight size={16} aria-hidden className="text-gold" />
    </Link>
  );
}

export function SiteHeader() {
  const { itemCount } = useCart();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);
  const [markHover, setMarkHover] = useState(false);
  const [openPanel, setOpenPanel] = useState<NavKey | null>(null);
  const [mountedPanel, setMountedPanel] = useState<NavKey | null>(null);
  const [panelLeft, setPanelLeft] = useState(0);
  const [expanded, setExpanded] = useState<NavKey | null>(null);
  const [motionReduced, setMotionReduced] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const itemRefs = useRef<Partial<Record<NavKey, HTMLAnchorElement | null>>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const prevCount = useRef(itemCount);
  const drawerRef = useRef<HTMLDivElement>(null);
  const lastPointer = useRef<string>("mouse");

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
    setExpanded(null);
    setOpenPanel(null);
    setMountedPanel(null);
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
        setOpenPanel(null);
        setMountedPanel(null);
      }
    };
    media.addEventListener("change", closeOnMobile);
    return () => media.removeEventListener("change", closeOnMobile);
  }, []);

  const clearTimer = (timer: React.RefObject<ReturnType<typeof setTimeout> | null>) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const focusFirst = () =>
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus());

  const showPanel = (key: NavKey, focusRow = false) => {
    clearTimer(openTimer);
    clearTimer(closeTimer);
    clearTimer(exitTimer);
    const item = itemRefs.current[key];
    const header = headerRef.current;
    if (item && header) setPanelLeft(item.getBoundingClientRect().left - header.getBoundingClientRect().left);
    setMountedPanel(key);
    setOpenPanel(key);
    if (focusRow) focusFirst();
  };

  const hidePanel = (restoreFocus = false) => {
    clearTimer(openTimer);
    clearTimer(closeTimer);
    const key = openPanel;
    setOpenPanel(null);
    clearTimer(exitTimer);
    exitTimer.current = setTimeout(() => setMountedPanel(null), motionReduced ? 0 : 200);
    if (restoreFocus && key) itemRefs.current[key]?.focus();
  };

  const scheduleOpen = (key: NavKey) => {
    clearTimer(closeTimer);
    if (openPanel === key) return;
    clearTimer(openTimer);
    openTimer.current = setTimeout(() => showPanel(key), 120);
  };
  const scheduleClose = () => {
    clearTimer(openTimer);
    clearTimer(closeTimer);
    closeTimer.current = setTimeout(() => hidePanel(), 260);
  };

  useEffect(() => {
    if (!openPanel) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); hidePanel(true); return; }
      if (!panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href]"));
      if (!nodes.length) return;
      const idx = nodes.indexOf(document.activeElement as HTMLElement);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        if (idx === -1 && !Object.values(itemRefs.current).includes(document.activeElement as HTMLAnchorElement)) return;
        event.preventDefault();
        const next = idx === -1 ? 0 : (idx + (event.key === "ArrowDown" ? 1 : -1) + nodes.length) % nodes.length;
        nodes[next]?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      if (idx === -1) {
        event.preventDefault();
        nodes[0]?.focus();
      } else if (event.shiftKey && idx === 0) {
        event.preventDefault(); nodes[nodes.length - 1]?.focus();
      } else if (!event.shiftKey && idx === nodes.length - 1) {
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
  }, [openPanel, motionReduced]);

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
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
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
    !scrolled && (pathname === "/" || pathname === "/heritage" || /^\/collection\/[^/]+$/.test(pathname));

  const isActive = (to: string) => pathname === to || pathname.startsWith(`${to}/`);
  const panelHandlers = {
    onPointerEnter: () => clearTimer(closeTimer),
    onPointerLeave: (event: React.PointerEvent) => { if (event.pointerType === "mouse") scheduleClose(); },
  };
  const fullWidth = mountedPanel === "collection" || mountedPanel === "shop";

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
          overHero && !openPanel
            ? "border-b border-transparent bg-transparent"
            : scrolled
              ? "pr-header-rest border-b border-hairline bg-obsidian/94 backdrop-blur-[16px]"
              : "pr-header-rest border-b border-hairline bg-obsidian",
        )}
        data-wash={markHover ? "bright" : undefined}
      >
        <div className="pr-shell hidden h-[72px] items-center justify-between lg:flex">
          <Link to="/" aria-label="Paul Rohanson home" onMouseEnter={() => setMarkHover(true)} onMouseLeave={() => setMarkHover(false)}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="pr-nav flex items-center gap-9" data-panel-open={openPanel ? "true" : undefined}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                ref={(el) => { itemRefs.current[item.key] = el; }}
                to={item.to}
                aria-expanded={openPanel === item.key}
                aria-controls={PANEL_ID(item.key)}
                aria-haspopup="menu"
                data-active={openPanel === item.key || isActive(item.to) ? "true" : undefined}
                onPointerDown={(e) => { lastPointer.current = e.pointerType; }}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") scheduleOpen(item.key); }}
                onPointerLeave={(e) => { if (e.pointerType === "mouse") scheduleClose(); }}
                onClick={(e) => {
                  const keyboard = e.detail === 0;
                  const coarse = lastPointer.current !== "mouse" || window.matchMedia("(pointer: coarse)").matches;
                  if (keyboard) { e.preventDefault(); showPanel(item.key, true); return; }
                  if (coarse && openPanel !== item.key) { e.preventDefault(); showPanel(item.key); }
                }}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "ArrowDown") { e.preventDefault(); showPanel(item.key, true); }
                }}
                className="pr-nav-item pb-2 pt-2 text-[15px] tracking-[0.06em] text-silver"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6 text-silver">
            <Link to="/search" aria-label="Search" className="pr-icon-btn"><Search size={18} /></Link>
            <Link to="/account" aria-label="Account" className="pr-icon-btn"><User size={18} /></Link>
            <Link to="/wishlist" aria-label="Wishlist" className="pr-icon-btn"><Heart size={18} /></Link>
            <Link to="/cart" aria-label={`Cart, ${itemCount} items`} className="pr-icon-btn relative">
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <span key={`d-${bumpKey}`} className={cn("absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-gold text-[13px] leading-none text-obsidian", bumpKey > 0 && "pr-badge-pop")}>
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile */}
        <div className="pr-shell flex h-14 items-center justify-between lg:hidden">
          <button type="button" aria-label="Open menu" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)} className="pr-icon-btn">
            <Menu size={24} />
          </button>
          <Link to="/" aria-label="Paul Rohanson home"><Logo /></Link>
          <div className="flex items-center gap-4">
            <Link to="/search" aria-label="Search" className="pr-icon-btn"><Search size={22} /></Link>
            <Link to="/cart" aria-label={`Cart, ${itemCount} items`} className="pr-icon-btn relative">
              <ShoppingBag size={22} />
              {itemCount > 0 && (
                <span key={`m-${bumpKey}`} className={cn("absolute -right-2 -top-2 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-gold text-[13px] leading-none text-obsidian", bumpKey > 0 && "pr-badge-pop")}>
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {mountedPanel && (
        <div
          key={mountedPanel}
          id={PANEL_ID(mountedPanel)}
          ref={panelRef}
          role="menu"
          aria-label={NAV_ITEMS.find((n) => n.key === mountedPanel)?.label}
          data-open={openPanel === mountedPanel}
          style={fullWidth ? undefined : { left: panelLeft }}
          className={cn(
            "pr-mega absolute top-full hidden bg-obsidian/98 backdrop-blur-[20px] lg:block",
            fullWidth ? "left-0 w-full border-b border-hairline" : "border border-hairline",
          )}
          {...panelHandlers}
        >
          {mountedPanel === "collection" && (
            <div className="mx-auto max-w-[1440px] px-16 pb-12 pt-[72px] max-[1279px]:px-12">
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
              <div className="mt-14 text-center">
                <Link role="menuitem" to="/collection" className="pr-btn pr-btn-secondary inline-flex items-center gap-3">
                  {COLLECTION_PANEL.viewAll} <ArrowRight size={18} aria-hidden className="text-gold" />
                </Link>
              </div>
            </div>
          )}

          {mountedPanel === "shop" && (
            <div className="mx-auto max-w-[1440px] px-16 pb-10 pt-14 max-[1279px]:px-12">
              <p className="text-[13px] uppercase tracking-[0.18em] text-gold">{SHOP_PANEL.eyebrow}</p>
              <div className="mt-5 flex gap-5">
                {SHOP_PANEL.products.map((p) => (
                  <Link key={p.slug} role="menuitem" to="/product/$slug" params={{ slug: p.slug }} aria-label={p.name} className="pr-shop-thumb block h-[110px] w-[88px] shrink-0 overflow-hidden border border-hairline">
                    <img src={p.photo} alt="" aria-hidden="true" className="h-full w-full object-cover" />
                  </Link>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between gap-6">
                <p className="flex items-center gap-4 text-[15px]">
                  <span className="text-platinum">{SHOP_PANEL.count}</span>
                  <span aria-hidden className="h-4 w-px bg-hairline" />
                  <span className="text-silver">{SHOP_PANEL.priceRange}</span>
                </p>
                <PanelCta to="/shop" label={SHOP_PANEL.cta} />
              </div>
            </div>
          )}

          {mountedPanel === "about" && (
            <div className="grid w-[720px] grid-cols-12 items-center gap-8 p-12">
              <div className="col-span-5 flex aspect-[3/2] items-center justify-center border border-hairline bg-graphite p-3 text-center text-[13px] text-ash">
                {ABOUT_PANEL.imageLabel}
              </div>
              <div className="col-span-7">
                <p className="max-w-[28ch] font-display text-[20px] leading-[1.4] text-platinum">{ABOUT_PANEL.quote}</p>
                <div className="mt-6"><PanelCta to="/about" label={ABOUT_PANEL.cta} /></div>
              </div>
            </div>
          )}

          {mountedPanel === "support" && (
            <div className="w-[260px] py-4">
              {SUPPORT_PANEL.map((row) => (
                <Link key={row.label} role="menuitem" to={row.to} className="pr-support-row flex h-11 items-center px-5 text-[15px] text-silver">
                  {row.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {drawerOpen && (
        <div ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menu" className="pr-drawer fixed inset-0 z-50 flex h-dvh w-full flex-col overflow-y-auto bg-obsidian px-5 py-4 lg:hidden">
          <div className="pr-header-rest -mx-5 flex items-center justify-between px-5 pb-4">
            <Logo />
            <button type="button" aria-label="Close menu" onClick={() => setDrawerOpen(false)} className="pr-icon-btn"><X size={24} /></button>
          </div>
          <nav aria-label="Mobile" className="mt-8 flex flex-col">
            {NAV_ITEMS.map((item, i) =>
              item.key === "collection" || item.key === "support" ? (
                <div key={item.key} className="border-b border-hairline">
                  <Button
                    type="button"
                    variant="ghost"
                    aria-expanded={expanded === item.key}
                    aria-controls={`mobile-${item.key}`}
                    onClick={() => setExpanded((v) => (v === item.key ? null : item.key))}
                    className="pr-drawer-item flex h-auto w-full justify-between rounded-none px-0 py-4 text-left text-h3 font-normal text-silver shadow-none hover:bg-transparent hover:text-platinum"
                  >
                    {item.label}
                    <ChevronDown size={18} aria-hidden className={cn("text-gold transition-transform", expanded === item.key && "rotate-180")} />
                  </Button>
                  {expanded === "collection" && item.key === "collection" && (
                    <div id="mobile-collection" className="pb-4 pl-3">
                      {COLLECTION_MENU.map((collection) => (
                        <Link key={collection.slug} to="/collection/$slug" params={{ slug: collection.slug }} className="flex items-center gap-4 border-b border-hairline py-3 text-platinum">
                          <img src={collection.tile} width={48} height={48} alt="" aria-hidden="true" className="h-12 w-12 border border-hairline object-cover" />
                          <span>{collection.name}<span className="block text-[14px] text-silver">{collection.count} Watches</span></span>
                        </Link>
                      ))}
                      <Link to="/collection" className="flex items-center justify-between py-4 text-[15px] text-platinum">
                        {COLLECTION_PANEL.mobileViewAll} <ArrowRight size={16} aria-hidden className="text-gold" />
                      </Link>
                    </div>
                  )}
                  {expanded === "support" && item.key === "support" && (
                    <div id="mobile-support" className="pb-4 pl-3">
                      {SUPPORT_PANEL.map((row) => (
                        <Link key={row.label} to={row.to} className="block border-b border-hairline py-3 text-[15px] text-silver last:border-b-0">{row.label}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.key} to={item.to} style={{ animationDelay: `${i * 40}ms` }} className={cn("pr-drawer-item text-h3 border-b border-hairline py-4", isActive(item.to) ? "text-pure-white" : "text-silver")}>
                  {item.label}
                </Link>
              ),
            )}

            <div className="mt-6 flex flex-col border-t border-hairline pt-6">
              <Link to="/account" className="py-3 text-body text-silver">Account</Link>
              <Link to="/wishlist" className="py-3 text-body text-silver">Wishlist</Link>
              <Link to="/journal" className="py-3 text-body text-silver">Journal</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
