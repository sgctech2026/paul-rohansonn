import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { CheckoutProgress } from "@/components/CheckoutProgress";
import { WireImage } from "@/components/wire";
import { PRODUCT_PHOTO } from "@/data/images";
import { formatPHP, useCart } from "@/context/cart";
import { PRODUCTS } from "@/data/products";
import { CHECKOUT_FLOW } from "@/content/checkout";
import { TEMP } from "@/data/temp-images";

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

function Page() {
  const { items, itemCount, subtotal, updateQty, removeItem } = useCart();
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  if (itemCount === 0) {
    return (
      <>
        <CheckoutProgress current="cart" />
        <div className="pr-shell">
          <div className="flex flex-col items-center py-40 text-center">
            <div className="flex h-16 w-16 items-center justify-center border border-gunmetal">
              <ShoppingBag size={32} strokeWidth={1.5} aria-hidden="true" className="text-ash" />
            </div>
            <h1 className="mt-8 text-[24px] leading-8 text-platinum pr-heading">{CART.empty.heading}</h1>
            <p className="mt-3 text-[14px] leading-6 text-silver">{CART.empty.body}</p>
            <Link to="/shop" className="pr-btn pr-btn-primary mt-8">
              {CART.empty.button}
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <CheckoutProgress current="cart" />
      <div className="pr-shell py-10 pb-28 lg:pb-16">
        <nav aria-label="Breadcrumb" className="text-[13px] leading-5 text-silver">
          <Link to="/" className="hover:text-platinum">
            Home
          </Link>
          <span className="px-2 text-ash">/</span>
          <span className="text-ash">Cart</span>
        </nav>

        <div className="mt-4 flex items-baseline gap-4">
          <h1 className="text-[32px] leading-10 text-pure-white pr-heading">{CART.heading}</h1>
          <span className="text-[14px] leading-6 text-silver">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ul className="border-t border-hairline">
              {items.map((item) => {
                const slug = slugForRef(item.ref);
                return (
                  <li key={item.id} className="relative flex gap-5 border-b border-hairline py-8">
                    <Link to="/product/$slug" params={{ slug }} className="block w-24 shrink-0 sm:w-[120px]">
                      <WireImage ratio="1:1" fill label={item.name} src={PRODUCT_PHOTO[item.id] ?? TEMP.watchMain} />
                    </Link>

                    <div className="min-w-0 flex-1 pr-10">
                      <Link
                        to="/product/$slug"
                        params={{ slug }}
                        className="block text-[16px] leading-6 text-pure-white hover:text-electric-purple"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-[13px] leading-5 text-ash">{item.ref}</p>
                      <p className="mt-1 text-[13px] leading-5 text-silver">
                        {item.variant}
                        <Link
                          to="/product/$slug"
                          params={{ slug }}
                          className="ml-3 text-electric-purple underline underline-offset-4"
                        >
                          Edit
                        </Link>
                      </p>

                      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                        <div className="flex items-center border border-gunmetal" style={{ borderRadius: 2 }}>
                          <button
                            type="button"
                            className="h-9 w-9 text-silver hover:text-electric-purple disabled:text-gunmetal"
                            aria-label={`Decrease quantity of ${item.name}`}
                            disabled={item.qty <= 1}
                            onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                          >
                            −
                          </button>
                          <span className="w-9 text-center text-[14px] text-platinum" aria-live="polite">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            className="h-9 w-9 text-silver hover:text-electric-purple disabled:text-gunmetal"
                            aria-label={`Increase quantity of ${item.name}`}
                            disabled={item.qty >= 5}
                            onClick={() => updateQty(item.id, Math.min(5, item.qty + 1))}
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-[16px] leading-6 text-platinum">{formatPHP(item.price === null ? null : item.price * item.qty)}</p>
                          {item.qty > 1 ? (
                            <p className="mt-1 text-[13px] leading-5 text-ash">{formatPHP(item.price)} each</p>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="absolute right-0 top-8 flex h-8 w-8 items-center justify-center text-silver hover:text-electric-purple"
                    >
                      ✕
                    </button>
                  </li>
                );
              })}
            </ul>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 text-[14px] leading-6 text-silver hover:text-electric-purple"
            >
              <span aria-hidden="true">‹</span> {CART.continueShopping}
            </Link>
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[120px]">
              <div className="border border-hairline bg-rich-black p-8">
                <h2 className="text-[18px] leading-7 text-pure-white">Order summary</h2>
                <dl className="mt-6 space-y-3 text-[14px] leading-6">
                  <div className="flex justify-between">
                    <dt className="text-silver">Subtotal</dt>
                    <dd className="text-platinum">{formatPHP(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-silver">Shipping</dt>
                    <dd className="text-platinum">{shipping === 0 ? "Free" : formatPHP(shipping)}</dd>
                  </div>
                  <p className="text-[13px] leading-5 text-silver">
                    {shipping === 0 ? CART.freeShippingApplied : CART.freeShippingThreshold}
                  </p>
                  <div className="flex justify-between border-t border-hairline pt-4">
                    <dt className="text-[16px] text-pure-white">Estimated total</dt>
                    <dd className="text-[16px] text-pure-white">{formatPHP(total)}</dd>
                  </div>
                </dl>

                <Link to="/checkout" className="pr-btn pr-btn-primary mt-8 flex h-14 w-full items-center justify-center">
                  {CART.checkout}
                </Link>

                <ul className="mt-6 space-y-3 text-[13px] leading-5 text-silver">
                  {CART.assurances.map((t) => (
                    <li key={t} className="flex items-center gap-3">
                      <span aria-hidden="true" className="h-4 w-4 shrink-0 border border-gunmetal" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex gap-3" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="h-[30px] w-12 border border-gunmetal" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 h-18 border-t border-hairline bg-obsidian/95 backdrop-blur lg:hidden">
        <div className="pr-shell flex h-[72px] items-center justify-between">
          <div>
            <p className="text-[13px] leading-5 text-silver">Estimated total</p>
            <p className="text-[16px] leading-6 text-pure-white">{formatPHP(total)}</p>
          </div>
          <Link to="/checkout" className="pr-btn pr-btn-primary flex h-12 items-center justify-center px-8">
            {CART.checkout}
          </Link>
        </div>
      </div>
    </>
  );
}
