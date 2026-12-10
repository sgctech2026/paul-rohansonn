import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";
import { CheckoutProgress } from "@/components/CheckoutProgress";
import { OrderThumb } from "@/components/OrderThumb";
import { Ambient } from "@/components/showroom";
import { Eyebrow } from "@/components/luxe";
import { formatPHP, type CartItem } from "@/context/cart";
import { CHECKOUT_FLOW } from "@/content/checkout";
import { DEFAULT_TINT, tintVars } from "@/data/tints";

const CONFIRMATION = CHECKOUT_FLOW.confirmation;

export const Route = createFileRoute("/order-confirmation")({
  head: () => ({
    meta: [
      { title: "Order confirmed — Paul Rohanson" },
      { name: "description", content: "Your Paul Rohanson order is confirmed." },
      { property: "og:title", content: "Order confirmed — Paul Rohanson" },
      { property: "og:description", content: "Your Paul Rohanson order is confirmed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

type Order = {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  codFee: number;
  total: number;
  delivery: "standard" | "express";
  payment: "cod" | "card" | "gcash" | "bank";
  email: string;
  address?: { name: string; street: string; city: string; province: string };
};

const PAYMENT_LABEL: Record<Order["payment"], string> = {
  cod: "Cash on delivery",
  card: "Credit or debit card",
  gcash: "GCash",
  bank: "Bank transfer",
};

/** Same windows the checkout offers for each delivery option. */
const DELIVERY: Record<Order["delivery"], { label: string; window: string }> = {
  standard: { label: "Standard delivery", window: "3–5 business days" },
  express: { label: "Express delivery", window: "1–2 business days" },
};

const STATUS = ["Placed", "Packed", "Shipped", "Delivered"];

function Page() {
  const state = useRouterState({
    select: (s) => s.location.state as { order?: Order } | undefined,
  });
  const order = state?.order;

  const items = order?.items ?? [];
  const delivery = DELIVERY[order?.delivery ?? "standard"];
  const paymentLabel = PAYMENT_LABEL[order?.payment ?? "cod"];

  return (
    <div style={tintVars(DEFAULT_TINT)}>
      <CheckoutProgress current="confirmation" />

      {/* 01 — the moment */}
      <section className="relative isolate overflow-hidden">
        <Ambient tint={DEFAULT_TINT} className="-z-10" />
        <div className="pr-shell flex flex-col items-center py-16 text-center lg:py-24">
          <span className="oc-seal" aria-hidden="true">
            <Check size={30} strokeWidth={2.5} />
          </span>
          <p className="pv-ref mt-8 justify-center">
            <span aria-hidden="true" className="pv-ref-rule" />
            Thank you
            <span aria-hidden="true" className="pv-ref-rule" />
          </p>
          <h1 className="pv-title mt-4 text-[44px] md:text-[68px]">
            <span data-accent="true">{CONFIRMATION.heading}</span>
          </h1>
          <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.7] text-silver">
            {CONFIRMATION.body}
            {order?.email ? (
              <>
                {" "}
                <span className="text-platinum">{order.email}</span>
              </>
            ) : null}
          </p>

          {/* where the order is now */}
          <ol className="oc-status mt-12" aria-label="Order status">
            {STATUS.map((label, i) => (
              <li key={label} data-done={i === 0 ? "true" : undefined}>
                <span className="oc-status-dot" aria-hidden="true">
                  {i === 0 ? <Check size={11} strokeWidth={3} /> : null}
                </span>
                <span className="oc-status-label">{label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[13px] text-ash">{CONFIRMATION.statusHelper}</p>
        </div>
      </section>

      {/* 02 — details */}
      <section className="pr-shell pb-16 lg:pb-24">
        <div className="pr-container grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="sr-panel p-6 md:p-8 lg:col-span-7">
            <Eyebrow n="01" label={CONFIRMATION.sections.items} />
            <ul className="mt-6 space-y-4">
              {items.length === 0 ? (
                <li className="text-[14px] text-silver">{CONFIRMATION.itemsFallback}</li>
              ) : (
                items.map((item) => (
                  <li key={item.id} className="flex items-center gap-4">
                    <span className="relative">
                      <OrderThumb item={item} size={64} />
                      <span className="co-qty">{item.qty}</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[15px] uppercase tracking-[0.03em] text-pure-white">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-silver">{item.variant}</p>
                    </div>
                    <p className="text-[14px] text-platinum">
                      {formatPHP(item.price === null ? null : item.price * item.qty)}
                    </p>
                  </li>
                ))
              )}
            </ul>
            <dl className="mt-6 space-y-3 border-t border-white/[0.08] pt-6 text-[14px]">
              <div className="flex justify-between">
                <dt className="text-silver">Subtotal</dt>
                <dd className="text-platinum">{formatPHP(order?.subtotal ?? 0)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-silver">Shipping</dt>
                <dd className="text-platinum">
                  {(order?.shipping ?? 0) === 0 ? "Free" : formatPHP(order?.shipping ?? 0)}
                </dd>
              </div>
              {(order?.codFee ?? 0) > 0 && (
                <div className="flex justify-between">
                  <dt className="text-silver">Cash on delivery fee</dt>
                  <dd className="text-platinum">{formatPHP(order?.codFee ?? 0)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-white/[0.08] pt-4">
                <dt className="text-[12px] uppercase tracking-[0.16em] text-platinum">Total</dt>
                <dd className="font-display text-[24px] text-pure-white">
                  {formatPHP(order?.total ?? 0)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="sr-panel p-6 md:p-8 lg:col-span-5">
            <Eyebrow n="02" label={CONFIRMATION.sections.shipping} />
            <div className="mt-6 space-y-1 text-[14.5px]">
              {order?.address ? (
                <>
                  <p className="text-pure-white">{order.address.name}</p>
                  <p className="text-silver">{order.address.street}</p>
                  <p className="text-silver">{order.address.city}</p>
                  <p className="text-silver">{order.address.province}</p>
                </>
              ) : (
                <p className="text-silver">{CONFIRMATION.addressFallback}</p>
              )}
            </div>
            <dl className="mt-6 space-y-3 border-t border-white/[0.08] pt-6 text-[14px]">
              <div className="flex justify-between gap-6">
                <dt className="text-silver">Method</dt>
                <dd className="text-right text-platinum">{delivery.label}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-silver">Payment</dt>
                <dd className="text-right text-platinum">{paymentLabel}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-silver">{CONFIRMATION.sections.estimatedDelivery}</dt>
                <dd className="text-right text-platinum">{delivery.window}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <Link to="/shop" className="sr-btn pv-shine h-12 px-8">
            {CONFIRMATION.continueShopping} <ChevronRight size={14} aria-hidden="true" />
          </Link>
          <p className="text-[13px] text-ash">
            {CONFIRMATION.support.before}
            <Link
              to="/contact"
              className="text-platinum underline underline-offset-4 hover:text-[rgb(var(--lx))]"
            >
              {CONFIRMATION.support.link}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
