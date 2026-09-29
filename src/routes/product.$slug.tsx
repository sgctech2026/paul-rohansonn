import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Search,
  Star,
  X,
} from "lucide-react";
import { WireImage, WireText } from "@/components/wire";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/utils";
import { formatPHP, formatTotal, useCart } from "@/context/cart";
import { useWishlist } from "@/context/wishlist";
import { PRODUCTS, type Product } from "@/data/products";
import { PRODUCT } from "@/content/product";
import { portraitAt } from "@/data/temp-images";
import { PRODUCT_PHOTO, PRODUCT_GALLERY, PACKAGING_BOX, PACKAGING_LABEL, type GallerySlot } from "@/data/images";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const product = PRODUCTS.find((p) => p.slug === params.slug);
    const title = product ? `${product.name} (${product.ref}) — Paul Rohanson` : "Watch not found — Paul Rohanson";
    const description = product
      ? `${product.fullName}. ${product.description} ${product.movement}, ${product.waterResistance} water resistance.`
      : "This timepiece could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

const STRAPS = ["Premium leather"];


function ProductPage() {
  const { slug } = Route.useParams();
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) return <NotFound />;
  return <ProductView key={product.slug} product={product} />;
}

function NotFound() {
  return (
    <div className="pr-shell flex min-h-[60vh] flex-col items-center justify-center py-40 text-center">
      <h1 className="pr-heading text-h2 text-platinum">{PRODUCT.notFound.heading}</h1>
      <p className="text-body mt-3 text-silver">{PRODUCT.notFound.body}</p>
      <Link to="/shop" className="pr-btn pr-btn-primary mt-8">
        {PRODUCT.notFound.button}
      </Link>
    </div>
  );
}

function ProductView({ product }: { product: Product }) {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const index = PRODUCTS.findIndex((p) => p.slug === product.slug);
  const prev = PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length]!;
  const next = PRODUCTS[(index + 1) % PRODUCTS.length]!;

  const gallery = useMemo(
    () =>
      (PRODUCT_GALLERY[product.slug] ?? product.images.map((v): GallerySlot => ({ view: v }))).map((slot) => ({
        src: slot.src,
        label: slot.src === PACKAGING_BOX ? PACKAGING_LABEL : `${product.name} — ${slot.view}`,
        packaging: slot.src === PACKAGING_BOX,
      })),
    [product],
  );

  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [strap, setStrap] = useState(STRAPS[0]!);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const SIZES = [product.caseSize];
  const [size, setSize] = useState(SIZES[0]!);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { has: wishHas, toggle: wishToggle } = useWishlist();
  const wished = wishHas(product.slug);
  const [drawer, setDrawer] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = actionsRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(([e]) => setShowBar(!e!.isIntersecting), {
      threshold: 0,
    });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const related = useMemo(() => {
    const same = PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.collectionSlug === product.collectionSlug,
    );
    const others = PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.collectionSlug !== product.collectionSlug,
    );
    return [...same, ...others].slice(0, 4);
  }, [product]);

  const cartLine = () => ({
    id: `${product.slug}-${strap}-${size}`,
    name: product.name,
    ref: product.ref,
    variant: `${strap} / ${size}`,
    price: product.price,
    qty,
    image: product.images[0]!,
  });

  const onAdd = () => {
    addItem(cartLine());
    setAdded(true);
    setDrawer(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  const onBuyNow = () => {
    addItem(cartLine());
    navigate({ to: "/checkout" });
  };

  return (
    <div className="pb-24 md:pb-0">
      {/* 01 BREADCRUMB + PRODUCT NAV */}
      <div className="pr-shell pt-10">
        <div className="pr-container flex items-center justify-between gap-6">
          <nav aria-label="Breadcrumb" className="text-caption text-silver">
            <Link to="/" className="hover:text-platinum">
              Home
            </Link>
            <span className="px-2 text-ash">/</span>
            <Link to="/shop" className="hover:text-platinum">
              Shop
            </Link>
            <span className="px-2 text-ash">/</span>
            <Link
              to="/collection/$slug"
              params={{ slug: product.collectionSlug }}
              className="hover:text-platinum"
            >
              {product.collection}
            </Link>
            <span className="px-2 text-ash">/</span>
            <span className="text-platinum">{product.name}</span>
          </nav>

          <div className="hidden items-center gap-6 text-caption text-silver md:flex">
            <Link
              to="/product/$slug"
              params={{ slug: prev.slug }}
              className="flex items-center gap-1 hover:text-platinum"
            >
              <ChevronLeft size={14} /> Previous
            </Link>
            <Link
              to="/product/$slug"
              params={{ slug: next.slug }}
              className="flex items-center gap-1 hover:text-platinum"
            >
              Next <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      <section className="pr-shell pt-10">
        <div className="pr-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* 02 GALLERY */}
          <div className="lg:col-span-7">
            <div className="hidden gap-5 lg:flex">
              <div className="sticky top-[120px] flex w-20 shrink-0 flex-col gap-3">
                {gallery.map(({ src, label, packaging }, i) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`View ${label}`}
                    aria-pressed={i === active}
                    className={cn(
                      "border",
                      i === active ? "border-gold" : "border-gunmetal hover:border-silver",
                    )}
                  >
                    <WireImage
                      ratio="1:1"
                      fill
                      label={label}
                      src={src}
                      packaging={packaging}
                      className="border-0"
                    />
                  </button>
                ))}
              </div>

              <div className="relative flex-1">
                <WireImage
                  ratio="4:5"
                  fill
                  label={gallery[active]!.label}
                  src={gallery[active]!.src}
                  packaging={gallery[active]!.packaging}
                  eager={active === 0}
                />
                {gallery[active]!.src ? (
                  <button
                    type="button"
                    onClick={() => setLightbox(true)}
                    aria-label="Zoom image"
                    className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-[2px] border border-gunmetal bg-obsidian/60 text-silver"
                  >
                    <Search size={18} />
                  </button>
                ) : null}
              </div>
            </div>

            {/* Mobile carousel */}
            <div className="lg:hidden">
              <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {gallery.map(({ src, label, packaging }, i) => (
                  <div key={label} className="w-full shrink-0 snap-center">
                    <WireImage
                      ratio="1:1"
                      fill
                      label={label}
                      src={src}
                      packaging={packaging}
                      eager={i === 0}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center gap-2">
                {gallery.map(({ label }, i) => (
                  <span
                    key={label}
                    aria-hidden
                    className={cn(
                      "h-[6px] w-[6px] rounded-full",
                      i === 0 ? "bg-gold" : "bg-gunmetal",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 03 PRODUCT INFORMATION */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[120px]">
              <Link
                to="/collection/$slug"
                params={{ slug: product.collectionSlug }}
                className="text-caption text-silver hover:text-platinum"
              >
                {product.collection}
              </Link>
              <h1 className="text-h1 mt-3">{product.name}</h1>
              <p className="text-caption mt-2 text-ash">{product.ref}</p>
              <p className="text-h3 mt-4 text-platinum">{formatPHP(product.price)}</p>

              {product.limited && (
                 <span className="mt-4 inline-block border border-gunmetal px-2 py-1 text-[13px] leading-none text-gold">
                  Limited edition
                </span>
              )}

              <div className="my-8 h-px bg-hairline" />
              <div className="max-w-[60ch]">
                <p className="text-body text-silver">{product.description}</p>
                <p className="text-body mt-4 text-silver">{PRODUCT.description.shared}</p>
              </div>

              {/* VARIANTS */}
              <div className="mt-10">
                <p className="text-caption text-silver">Strap</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {STRAPS.map((s) => (
                    <VariantPill
                      key={s}
                      label={s}
                      selected={strap === s}
                      disabled={false}
                      onSelect={() => setStrap(s)}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="text-caption text-silver">Case size</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {SIZES.map((s) => (
                    <VariantPill
                      key={s}
                      label={s}
                      selected={size === s}
                      disabled={false}
                      onSelect={() => setSize(s)}
                    />
                  ))}
                </div>
                <p className="text-caption mt-3 text-ash">
                  {PRODUCT.variants.sizeHelperPrefix}
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="underline underline-offset-4 hover:text-platinum"
                  >
                    {PRODUCT.variants.sizeHelperLink}
                  </button>
                  .
                </p>
              </div>

              {/* QUANTITY */}
              <div className="mt-8">
                <p className="text-caption text-silver">Quantity</p>
                <div className="mt-3 flex items-center gap-3">
                  <StepBtn
                    label="Decrease quantity"
                    disabled={qty <= 1}
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    <Minus size={16} />
                  </StepBtn>
                  <span className="w-8 text-center text-body text-platinum" aria-live="polite">
                    {qty}
                  </span>
                  <StepBtn
                    label="Increase quantity"
                    disabled={qty >= 5}
                    onClick={() => setQty((q) => Math.min(5, q + 1))}
                  >
                    <Plus size={16} />
                  </StepBtn>
                </div>
              </div>

              {/* ACTIONS */}
              <div ref={actionsRef} className="mt-8 flex flex-col gap-3">
                {product.inStock ? (
                  <>
                    <button
                      type="button"
                      onClick={onAdd}
                      className="pr-btn pr-btn-primary h-14 w-full"
                    >
                      {added ? "Added to cart" : "Add to cart"}
                    </button>
                    <button
                      type="button"
                      onClick={onBuyNow}
                      className="pr-btn pr-btn-secondary h-14 w-full"
                    >
                      Buy now
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled
                      className="pr-btn h-14 w-full cursor-not-allowed border border-hairline text-ash"
                    >
                      Out of stock
                    </button>
                    <button
                      type="button"
                      className="text-caption text-silver underline underline-offset-4 hover:text-platinum"
                    >
                      Notify me when available
                    </button>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => wishToggle(product.slug)}
                aria-pressed={wished}
                className={cn(
                  "mt-6 flex items-center gap-2 text-caption",
                  wished ? "text-gold" : "text-silver hover:text-platinum",
                )}
              >
                <Heart size={16} className={cn(wished && "fill-gold")} />
                Save to wishlist
              </button>

              <div className="my-8 h-px bg-hairline" />
              <ul className="flex flex-col gap-4">
                {PRODUCT.assurance.map((t) => (
                  <li key={t} className="flex items-center gap-3 text-caption text-silver">
                    <Check size={16} className="text-ash" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 04 SPECIFICATIONS */}
      <section className="pr-surface-rich pr-shell mt-24 border-t border-hairline pt-16">
        <div className="pr-container">
          <h2 className="text-h2">Specifications</h2>
          <dl className="mt-8 grid grid-cols-1 gap-x-16 md:grid-cols-2">
            {specRows(product).map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between gap-6 border-b border-hairline py-5"
              >
                <dt className="text-caption text-silver">{k}</dt>
                <dd className="text-caption text-platinum">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 05 MOVEMENT */}
      <section className="pr-surface-wash pr-shell py-24">
        <div className="pr-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <WireImage ratio="3:2" label={PRODUCT.movement.imageLabel} src={undefined} />
          </div>
          <div className="lg:col-span-6">
            <h2 className="pr-heading text-h2">{PRODUCT.movement.heading}</h2>
            <p className="text-body mt-6 text-silver">{PRODUCT.movement.body}</p>
            <dl className="mt-8">
              {[
                ["Calibre", product.calibre],
                ["Power reserve", product.powerReserve],
                ["Frequency", product.frequency],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-hairline py-4">
                  <dt className="text-caption text-silver">{k}</dt>
                  <dd className="text-caption text-platinum">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 06 MATERIALS */}
      <section className="pr-shell pb-24">
        <div className="pr-container">
          <h2 className="pr-heading text-h2">{PRODUCT.materials.heading}</h2>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {PRODUCT.materials.items.map((m) => (
              <div key={m.caption}>
                <WireImage ratio="1:1" label={m.imageLabel} src={portraitAt(PRODUCT.materials.items.indexOf(m))} />
                <p className="text-body-l mt-5 text-pure-white">{m.caption}</p>
                <p className="text-body mt-3 text-silver">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 DIMENSIONS */}
      <section className="pr-surface-rich pr-shell pb-24">
        <div className="pr-container">
          <h2 className="pr-heading text-h2">{PRODUCT.dimensions.heading}</h2>
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <WireImage ratio="16:9" label={PRODUCT.dimensions.imageLabel} src={undefined} />
            </div>
            <div className="lg:col-span-4">
              <dl>
                {[
                  ["Diameter", product.caseSize],
                  ["Thickness", product.caseThickness],
                  ["Lug to lug", product.lugToLug],
                  ["Strap width", product.lugWidth],
                  ["Weight", product.weight],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-hairline py-4">
                    <dt className="text-caption text-silver">{k}</dt>
                    <dd className="text-caption text-platinum">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ON THE WRIST */}
      <section className="pr-shell pb-24">
        <div className="pr-container max-w-[62ch]">
          <h2 className="pr-heading text-h2">{PRODUCT.wrist.heading}</h2>
          <p className="text-body mt-6 text-silver">{PRODUCT.wrist.body}</p>
        </div>
      </section>

      {sizeGuideOpen && <SizeGuide onClose={() => setSizeGuideOpen(false)} />}

      {/* 08 SHIPPING & WARRANTY */}
      <section className="pr-shell pb-24">
        <div className="pr-container border-t border-hairline">
          <Accordion title={PRODUCT.accordions[0]!.title} defaultOpen>
            <div className="flex items-start gap-5">
              <div className="w-20 shrink-0">
                <WireImage
                  ratio="1:1"
                  packaging
                  label="Paul Rohanson presentation box"
                  src={PACKAGING_BOX}
                />
              </div>
              <p className="text-body text-silver">{PRODUCT.accordions[0]!.body}</p>
            </div>
          </Accordion>
          <Accordion title={PRODUCT.accordions[1]!.title}>
            <p className="text-body text-silver">{PRODUCT.accordions[1]!.body}</p>
            <Link
              to="/warranty-service"
              className="mt-5 inline-block text-caption text-silver underline underline-offset-4 hover:text-platinum"
            >
              Warranty and service
            </Link>
          </Accordion>
        </div>
      </section>

      {/* 09 REVIEWS */}
      <section className="pr-surface-rich pr-shell pb-24">
        <div className="pr-container">
          <h2 className="pr-heading text-h2">{PRODUCT.reviews.heading}</h2>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Stars value={5} />
            <span className="text-h3 text-platinum">4.8</span>
            <span className="text-caption text-silver">{PRODUCT.reviews.summary}</span>
            <button type="button" className="pr-btn pr-btn-secondary ml-auto h-10">
              Write a review
            </button>
          </div>

          <div className="mt-8 max-w-md">
            {[
              ["5", 18],
              ["4", 4],
              ["3", 1],
              ["2", 1],
              ["1", 0],
            ].map(([label, count]) => (
              <div key={label as string} className="flex items-center gap-4 py-2">
                <span className="w-3 text-caption text-silver">{label}</span>
                <div className="h-[2px] flex-1 bg-hairline">
                  <div
                    className="h-full bg-gold"
                    style={{ width: `${((count as number) / 24) * 100}%` }}
                  />
                </div>
                <span className="w-6 text-right text-caption text-ash">{count}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-hairline">
            {PRODUCT.reviews.items.map((r) => (
              <div key={r.title} className="border-b border-hairline py-8">
                <Stars value={5} />
                <p className="text-body-l mt-5 text-pure-white">{r.title}</p>
                <p className="text-body mt-5 text-silver">{r.body}</p>
                <div className="mt-6 flex items-center justify-between gap-6">
                  <span className="text-caption text-silver">{r.author}</span>
                  <span className="text-caption text-ash">Verified purchase</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <button type="button" className="pr-btn pr-btn-secondary">
              {PRODUCT.reviews.button}
            </button>
          </div>
        </div>
      </section>

      {/* 10 RELATED */}
      <section className="pr-shell pb-24">
        <div className="pr-container">
          <h2 className="pr-heading text-h2">{PRODUCT.related.heading}</h2>
          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-10">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 11 MOBILE STICKY BAR */}
      {showBar && product.inStock && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-obsidian/96 backdrop-blur md:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="flex h-[72px] items-center justify-between gap-4 px-5">
            <span className="text-body text-platinum">{formatPHP(product.price)}</span>
            <button type="button" onClick={onAdd} className="pr-btn pr-btn-primary h-12">
              Add to cart
            </button>
          </div>
        </div>
      )}

      {lightbox && (
        <Lightbox
          images={gallery}
          index={active}
          onIndex={setActive}
          onClose={() => setLightbox(false)}
        />
      )}
      {drawer && <CartDrawer onClose={() => setDrawer(false)} />}
    </div>
  );
}

/* ---------------- Pieces ---------------- */

function VariantPill({
  label,
  selected,
  disabled,
  onSelect,
}: {
  label: string;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
}) {
  if (disabled) {
    return (
      <span
        aria-disabled="true"
        className="relative flex h-10 cursor-not-allowed items-center rounded-[2px] border border-hairline px-5 text-[14px] text-ash"
      >
        {label}
        <span
          aria-hidden
          className="absolute left-2 right-2 top-1/2 h-px -rotate-6 bg-gunmetal"
        />
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex h-10 items-center rounded-[2px] border px-5 text-[14px] transition-colors duration-200",
        selected
          ? "border-gold text-pure-white ring-1 ring-inset ring-gold"
          : "border-gunmetal text-silver hover:text-platinum",
      )}
    >
      {label}
    </button>
  );
}

function StepBtn({
  children,
  label,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-[2px] border border-gunmetal",
        disabled ? "cursor-not-allowed text-ash" : "text-platinum",
      )}
    >
      {children}
    </button>
  );
}

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-hairline">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-6 text-left text-body text-platinum"
      >
        {title}
        <ChevronDown
          size={18}
          className={cn("text-silver transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open && <div className="pb-8">{children}</div>}
    </div>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          className={i <= value ? "fill-platinum text-platinum" : "text-gunmetal"}
          aria-hidden
        />
      ))}
    </div>
  );
}

function useFocusTrap(onClose: () => void, extraKeys?: (e: KeyboardEvent) => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    node?.querySelector<HTMLElement>("button, [href], input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      extraKeys?.(e);
      if (e.key !== "Tab" || !node) return;
      const items = Array.from(
        node.querySelectorAll<HTMLElement>("button, [href], input:not([type=hidden])"),
      ).filter((el) => !el.hasAttribute("disabled"));
      if (!items.length) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, extraKeys]);
  return ref;
}

function Lightbox({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: { src?: string | undefined; label: string }[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const step = (d: number) => onIndex((index + d + images.length) % images.length);
  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };
  const ref = useFocusTrap(onClose, keys);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/96"
    >
      <button
        type="button"
        aria-label="Close image viewer"
        onClick={onClose}
        className="pr-icon-btn absolute right-6 top-6"
      >
        <X size={22} />
      </button>
      <button
        type="button"
        aria-label="Previous image"
        onClick={() => step(-1)}
        className="pr-icon-btn absolute left-4 md:left-10"
      >
        <ChevronLeft size={28} />
      </button>
      <div className="h-[90vh] max-w-[90vw]">
        <WireImage
          ratio="4:5"
          label={images[index]!.label}
          src={images[index]!.src}
          className="h-full w-auto"
        />
      </div>
      <button
        type="button"
        aria-label="Next image"
        onClick={() => step(1)}
        className="pr-icon-btn absolute right-4 md:right-10"
      >
        <ChevronRight size={28} />
      </button>
    </div>
  );
}

function CartDrawer({ onClose }: { onClose: () => void }) {
  const { items, subtotal } = useCart();
  const ref = useFocusTrap(onClose);

  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-obsidian/80" onClick={onClose} aria-hidden />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
        className="absolute right-0 top-0 flex h-full w-full max-w-[400px] flex-col border-l border-hairline bg-rich-black"
      >
        <div className="flex items-center justify-between border-b border-hairline p-5">
          <span className="text-body text-platinum">Cart</span>
          <button type="button" aria-label="Close cart" onClick={onClose} className="pr-icon-btn">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="text-caption text-silver">Your cart is empty.</p>
          ) : (
            items.map((i) => (
              <div key={i.id} className="flex gap-4 border-b border-hairline py-4">
                <div className="w-16 shrink-0">
                  <WireImage ratio="1:1" fill label={i.name} src={PRODUCT_PHOTO[i.id]} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-body text-pure-white">{i.name}</p>
                  <p className="text-caption text-ash">{i.ref}</p>
                  <p className="text-caption text-silver">{i.variant}</p>
                  <p className="text-caption mt-1 text-platinum">
                    {i.qty} × {formatPHP(i.price)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-hairline p-5">
          <div className="flex items-center justify-between">
            <span className="text-caption text-silver">Subtotal</span>
            <span className="text-body text-platinum">{formatTotal(subtotal, items)}</span>
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <Link to="/cart" onClick={onClose} className="pr-btn pr-btn-secondary w-full">
              View cart
            </Link>
            <Link to="/checkout" onClick={onClose} className="pr-btn pr-btn-primary w-full">
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function specRows(p: Product): [string, string][] {
  return [
    ["Reference", p.ref],
    ["Collection", p.collection],
    ["Finish", p.finish],
    ["Movement", p.movement],
    ["Calibre", p.calibre],
    ["Power reserve", p.powerReserve],
    ["Frequency", p.frequency],
    ["Jewels", p.jewels],
    ["Case material", p.material],
    ["Case size", p.caseSize],
    ["Case thickness", p.caseThickness],
    ["Lug to lug", p.lugToLug],
    ["Case shape", p.caseShape],
    ["Case back", p.caseBack],
    ["Crystal", p.crystal],
    ["Dial", p.dial],
    ["Markers and hands", p.markers],
    ["Water resistance", p.waterResistance],
    ["Strap", p.strap],
    ["Strap width", p.lugWidth],
    ["Clasp", p.clasp],
    ["Weight", p.weight],
  ];
}

function SizeGuide({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const g = PRODUCT.sizeGuide;
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current!;
    const focusables = () => Array.from(el.querySelectorAll<HTMLElement>("button, a[href]"));
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const f = focusables();
        if (!f.length) return;
        const first = f[0]!, last = f[f.length - 1]!;
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev?.focus(); };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/70 p-5" onClick={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="size-guide-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[520px] border border-gold bg-rich-black p-8 sm:p-10"
      >
        <button type="button" aria-label={g.close} onClick={onClose} className="absolute right-4 top-4 text-silver hover:text-platinum">
          <X size={20} />
        </button>
        <h2 id="size-guide-title" className="pr-heading text-h3 text-platinum">{g.heading}</h2>
        <p className="text-body mt-4 text-silver">{g.body}</p>
        <table className="mt-6 w-full text-left text-[15px]">
          <thead>
            <tr className="border-b border-hairline text-[13px] text-ash">
              <th className="py-3 font-normal">Wrist</th>
              <th className="py-3 font-normal">Case</th>
              <th className="py-3 font-normal">Collection</th>
            </tr>
          </thead>
          <tbody>
            {g.rows.map((r) => (
              <tr key={r.size} className="border-b border-hairline">
                <td className="py-3 text-silver">{r.wrist}</td>
                <td className="py-3 text-platinum">{r.size}</td>
                <td className="py-3 text-platinum">{r.collection}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-body mt-6 text-silver">{g.closing}</p>
      </div>
    </div>
  );
}
