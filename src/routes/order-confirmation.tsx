import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { CheckoutProgress } from "@/components/CheckoutProgress";
import { WireImage } from "@/components/wire";
import { PRODUCT_PHOTO, PACKAGING_BOX } from "@/data/images";
import { formatPHP, formatTotal, type CartItem } from "@/context/cart";
import { CHECKOUT_FLOW } from "@/content/checkout";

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

const STATUS = ["Placed", "Packed", "Shipped", "Delivered"];

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12.5 10 17.5 19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Page() {
  const state = useRouterState({ select: (s) => s.location.state as { order?: Order } | undefined });
  const order = state?.order;

  const items = order?.items ?? [];
  const subtotal = order?.subtotal ?? 0;
  const shipping = order?.shipping ?? 0;
  const total = order?.total ?? 0;
  const deliveryLabel = order?.delivery === "express" ? "Express delivery" : "Standard delivery";
  const paymentLabel = PAYMENT_LABEL[order?.payment ?? "cod"];

  return (
    <>
      <CheckoutProgress current="confirmation" />
      <div className="pr-surface-wash pr-shell">
        <div className="flex flex-col items-center pt-24 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full ring-2 ring-success">
            <Check className="h-7 w-7 text-success" />
          </span>
          <h1 className="mt-8 text-[32px] leading-10 text-pure-white pr-heading">{CONFIRMATION.heading}</h1>
          <p className="mt-3 text-[16px] leading-6 text-platinum">Order #PR-000000</p>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-[14px] leading-6 text-silver">{CONFIRMATION.body}</span>
          </div>
        </div>

      </div>
      <div className="pr-surface-rich pr-shell mt-16">
        <div className="grid grid-cols-1 gap-12 border-t border-hairline pt-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[18px] leading-7 text-pure-white pr-heading">{CONFIRMATION.sections.items}</h2>
            <ul className="mt-6 space-y-4">
              {items.length === 0 ? (
                <li className="text-[14px] leading-6 text-silver">{CONFIRMATION.itemsFallback}</li>
              ) : (
                items.map((item) => (
                  <li key={item.id} className="flex items-start gap-4">
                    <div className="w-16 shrink-0">
                      <WireImage ratio="1:1" fill label={item.name} src={PRODUCT_PHOTO[item.id]} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] leading-6 text-platinum">{item.name}</p>
                      <p className="text-[13px] leading-5 text-ash">{item.variant}</p>
                      <p className="text-[13px] leading-5 text-silver">×{item.qty}</p>
                    </div>
                    <p className="text-[14px] leading-6 text-platinum">{formatPHP(item.price === null ? null : item.price * item.qty)}</p>
                  </li>
                ))
              )}
            </ul>
            <div className="mt-6 flex items-center gap-4">
              <div className="w-[120px] shrink-0">
                <WireImage
                  ratio="1:1"
                  packaging
                  label="Paul Rohanson presentation box"
                  src={PACKAGING_BOX}
                />
              </div>
              <p className="text-[14px] leading-6 text-silver">
                Every timepiece ships in its presentation box.
              </p>
            </div>
            <dl className="mt-6 space-y-3 border-t border-hairline pt-6 text-[14px] leading-6">
              <div className="flex justify-between">
                <dt className="text-silver">Subtotal</dt>
                <dd className="text-platinum">{formatTotal(subtotal, (order?.items ?? []))}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-silver">Shipping</dt>
                <dd className="text-platinum">{shipping === 0 ? "Free" : formatPHP(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-hairline pt-4">
                <dt className="text-[16px] text-pure-white">Total</dt>
                <dd className="text-[16px] text-pure-white">{formatTotal(total, (order?.items ?? []))}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="text-[18px] leading-7 text-pure-white pr-heading">{CONFIRMATION.sections.shipping}</h2>
            <div className="mt-6 space-y-1 text-[14px] leading-6">
              {order?.address ? (
                <>
                  <p className="text-platinum">{order.address.name}</p>
                  <p className="text-silver">{order.address.street}</p>
                  <p className="text-silver">{order.address.city}</p>
                  <p className="text-silver">{order.address.province}</p>
                  {order.email ? <p className="text-silver">{order.email}</p> : null}
                </>
              ) : (
                <p className="text-silver">{CONFIRMATION.addressFallback}</p>
              )}
            </div>
            <dl className="mt-6 space-y-3 border-t border-hairline pt-6 text-[14px] leading-6">
              <div className="flex justify-between">
                <dt className="text-silver">Method</dt>
                <dd className="text-platinum">{deliveryLabel}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-silver">Payment</dt>
                <dd className="text-platinum">{paymentLabel}</dd>
              </div>
            </dl>
            <h3 className="mt-8 text-[16px] leading-6 text-pure-white pr-heading">{CONFIRMATION.sections.estimatedDelivery}</h3>
            <p className="mt-2 text-[14px] leading-6 text-silver">12 – 16 September</p>
          </div>
        </div>

      </div>
      <div className="pr-shell pb-16">
        <div className="mt-16 border-t border-hairline pt-12">
          <ol className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {STATUS.map((label, i) => (
              <li key={label} className="flex items-center gap-3 sm:flex-1">
                {i > 0 ? (
                  <span
                    aria-hidden="true"
                    className={`hidden h-px flex-1 sm:block ${i === 1 ? "bg-gold" : "bg-gunmetal"}`}
                  />
                ) : null}
                <span
                  className={
                    i === 0
                      ? "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-deep text-pure-white"
                      : "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gunmetal"
                  }
                >
                  {i === 0 ? <Check className="h-3 w-3" /> : null}
                </span>
                <span className={`text-[14px] leading-6 ${i === 0 ? "text-platinum" : "text-ash"}`}>{label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[13px] leading-5 text-silver">{CONFIRMATION.statusHelper}</p>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button type="button" className="pr-btn pr-btn-primary">
            {CONFIRMATION.trackOrder}
          </button>
          <Link to="/shop" className="pr-btn pr-btn-secondary">
            {CONFIRMATION.continueShopping}
          </Link>
        </div>
        <p className="mt-6 text-center text-[13px] leading-5 text-ash">
          {CONFIRMATION.support.before}
          <Link to="/contact" className="text-platinum underline underline-offset-4">
            {CONFIRMATION.support.link}
          </Link>
        </p>
      </div>
    </>
  );
}
