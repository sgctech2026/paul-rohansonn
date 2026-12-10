import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, Lock, Minus, Plus, ShoppingBag } from "lucide-react";
import { CheckoutProgress } from "@/components/CheckoutProgress";
import { Ambient, ShowroomCard } from "@/components/showroom";
import { PRODUCT_PHOTO } from "@/data/images";
import { PRICE_ON_REQUEST, formatPHP, useCart } from "@/context/cart";
import { posterCrop } from "@/data/poster-crops";
import { PRODUCTS } from "@/data/products";
import { DEFAULT_TINT, tintFor, tintVars } from "@/data/tints";
import { useMemo } from "react";
import { CHECKOUT_FLOW } from "@/content/checkout";

const CART = CHECKOUT_FLOW.cart;

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart — Paul Rohanson" },
      { name: "description", content: "Review the timepieces in your Paul Rohanson cart." },
      { property: "og:title", content: "Cart — Paul Rohanson" },
      { property: "og:description", content: "Review the timepieces in your Paul Rohanson cart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

export function slugForRef(ref: string) {
  return PRODUCTS.find((p) => p.ref === ref)?.slug ?? PRODUCTS[0]!.slug;
}

export function shippingFor(subtotal: number) {
  return subtotal >= 7500 ? 0 : 150;
}

function productFor(id: string, ref: string) {
  return PRODUCTS.find((p) => p.slug === id) ?? PRODUCTS.find((p) => p.ref === ref);
}

function Page() {
  const { items, itemCount, subtotal, updateQty, removeItem } = useCart();
  // Watches without a published price make any total meaningless: say so
  // rather than showing a shipping-only figure as the total.
  const onRequest = items.some((i) => i.price === null);
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;
  const totalText = onRequest ? PRICE_ON_REQUEST : formatPHP(total);
  const first = items[0];
  const pageTint = first ? tintFor(productFor(first.id, first.ref)?.collectionSlug) : DEFAULT_TINT;

  /** Up to three watches not in the cart, the first item's collection first. */
  const suggestions = useMemo(() => {
    const inCart = new Set(items.map((i) => productFor(i.id, i.ref)?.slug));
    const lead = first ? productFor(first.id, first.ref)?.collectionSlug : undefined;
    const rest = PRODUCTS.filter((p) => !inCart.has(p.slug));
    return [
      ...rest.filter((p) => p.collectionSlug === lead),
      ...rest.filter((p) => p.collectionSlug !== lead),
    ].slice(0, 3);
  }, [items, first]);

  if (itemCount === 0) {
    return (
      <>
        <CheckoutProgress current="cart" />
        <section className="relative overflow-hidden" style={tintVars(pageTint)}>
          <Ambient tint={pageTint} />
          <div className="pr-shell relative">
            <div className="flex flex-col items-center py-40 text-center">
              <div className="sr-round h-16 w-16">
                <ShoppingBag size={26} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h1 className="sr-display mt-8 text-[40px] md:text-[56px]">{CART.empty.heading}</h1>
              <p className="mt-4 text-[14px] leading-6 text-silver">{CART.empty.body}</p>
              <Link to="/shop" className="sr-btn mt-8">
                {CART.empty.button}
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <CheckoutProgress current="cart" />
      <section className="relative overflow-hidden" style={tintVars(pageTint)}>
        <Ambient tint={pageTint} />
        <div className="pr-shell relative py-10 pb-32 lg:py-14 lg:pb-24">
          <nav aria-label="Breadcrumb" className="sr-label">
            <Link to="/" className="hover:text-platinum">
              Home
            </Link>
            <span className="px-2">/</span>
            <span className="text-silver">Cart</span>
          </nav>

          <h1 className="cr-title">Your cart</h1>

          <div className="cr-layout">
            {/* Items */}
            <div className="min-w-0">
              <ul className="cr-rows">
                {items.map((item) => {
                  const product = productFor(item.id, item.ref);
                  const slug = product?.slug ?? slugForRef(item.ref);
                  const photo = PRODUCT_PHOTO[slug] ?? product?.photo ?? item.image;
                  const details = [
                    item.variant,
                    product?.finish && `${product.finish} finish`,
                    product && "Automatic",
                  ].filter(Boolean);

                  return (
                    <li key={item.id} className="cr-row">
                      <Link
                        to="/product/$slug"
                        params={{ slug }}
                        className="cr-thumb"
                        aria-label={`View ${item.name}`}
                      >
                        {photo ? (
                          <img
                            src={photo}
                            alt=""
                            width={1000}
                            height={1000}
                            loading="lazy"
                            style={posterCrop(slug, "hero")}
                          />
                        ) : null}
                      </Link>

                      <div className="cr-info">
                        <Link to="/product/$slug" params={{ slug }} className="cr-name">
                          {item.name}
                        </Link>
                        <p className="cr-details">{details.join(" / ")}</p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="cr-remove"
                        >
                          Remove
                        </button>
                      </div>

                      <div className="cr-qty" role="group" aria-label={`Quantity of ${item.name}`}>
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          disabled={item.qty <= 1}
                          onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                        >
                          <Minus size={11} aria-hidden="true" />
                        </button>
                        <span aria-live="polite" className="tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          disabled={item.qty >= 5}
                          onClick={() => updateQty(item.id, Math.min(5, item.qty + 1))}
                        >
                          <Plus size={11} aria-hidden="true" />
                        </button>
                      </div>

                      <div className="cr-amount">
                        <p
                          className="cr-price"
                          data-request={item.price === null ? "true" : undefined}
                        >
                          {formatPHP(item.price === null ? null : item.price * item.qty)}
                        </p>
                        {item.price !== null && <p className="cr-unit">{formatPHP(item.price)}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Totals */}
            <aside aria-labelledby="cart-totals" className="cr-totals">
              <div className="lg:sticky lg:top-[120px]">
                <h2 id="cart-totals" className="cr-totals-title">
                  Cart totals
                </h2>
                <dl className="cr-sum">
                  <div>
                    <dt>Shipping (insured courier)</dt>
                    <dd>
                      {onRequest ? "With price" : shipping === 0 ? "Free" : formatPHP(shipping)}
                    </dd>
                  </div>
                  <div>
                    <dt>
                      Subtotal ({itemCount} {itemCount === 1 ? "watch" : "watches"})
                    </dt>
                    <dd>{onRequest ? PRICE_ON_REQUEST : formatPHP(subtotal)}</dd>
                  </div>
                  <div className="cr-sum-total">
                    <dt>Total</dt>
                    <dd>{totalText}</dd>
                  </div>
                </dl>
                <p className="cr-note">
                  {onRequest
                    ? "Prices for these watches are not published yet, so no total is shown."
                    : shipping === 0
                      ? CART.freeShippingApplied
                      : CART.freeShippingThreshold}
                </p>

                <Link to="/checkout" className="cr-checkout">
                  <Lock size={13} aria-hidden="true" />
                  Proceed to checkout
                </Link>
                <Link to="/shop" className="cr-continue">
                  <ChevronLeft size={13} aria-hidden="true" /> {CART.continueShopping}
                </Link>
              </div>
            </aside>
          </div>

          {suggestions.length > 0 && (
            <section aria-labelledby="cart-more" className="mt-20 lg:mt-24">
              <p className="pv-eyebrow">
                You may also like
                <span aria-hidden="true" className="pv-eyebrow-rule" />
              </p>
              <h2 id="cart-more" className="sr-display mt-3 text-[28px] md:text-[40px]">
                Complete the collection
              </h2>
              <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
                {suggestions.map((p) => (
                  <ShowroomCard key={p.slug} product={p} quickAdd />
                ))}
              </div>
            </section>
          )}
        </div>
      </section>

      <div
        data-bottom-bar="tablet"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-obsidian/90 backdrop-blur lg:hidden"
        style={tintVars(pageTint)}
      >
        <div className="pr-shell flex h-[72px] items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="sr-label">Total</p>
            <p className="truncate text-[15px] font-600 text-pure-white tabular-nums">
              {totalText}
            </p>
          </div>
          <Link to="/checkout" className="sr-btn h-11 shrink-0 gap-2 px-7">
            <Lock size={13} aria-hidden="true" />
            {CART.checkout}
          </Link>
        </div>
      </div>
    </>
  );
}
