import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CheckoutProgress } from "@/components/CheckoutProgress";
import { Lock } from "lucide-react";
import { OrderThumb } from "@/components/OrderThumb";
import { Ambient } from "@/components/showroom";
import { DEFAULT_TINT, tintVars } from "@/data/tints";
import { formatPHP, useCart, type CartItem } from "@/context/cart";
import { shippingFor } from "./cart";
import { CHECKOUT_FLOW } from "@/content/checkout";

const CO = CHECKOUT_FLOW.checkout;

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Paul Rohanson" },
      { name: "description", content: "Complete your Paul Rohanson order." },
      { property: "og:title", content: "Checkout — Paul Rohanson" },
      { property: "og:description", content: "Complete your Paul Rohanson order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const PROVINCES = [
  "Metro Manila",
  "Cavite",
  "Laguna",
  "Rizal",
  "Bulacan",
  "Batangas",
  "Pampanga",
  "Cebu",
  "Iloilo",
  "Davao del Sur",
];

type Fields = Record<string, string>;

const SPECIFIC_ERRORS: Record<string, string> = {
  email: CO.errors.email,
  mobile: CO.errors.mobile,
  street: CO.errors.street,
  bStreet: CO.errors.street,
  province: CO.errors.province,
  bProvince: CO.errors.province,
  postal: CO.errors.postal,
  bPostal: CO.errors.postal,
};

const REQUIRED: { name: string; label: string }[] = [
  { name: "email", label: "Email address" },
  { name: "mobile", label: "Mobile number" },
  { name: "firstName", label: "First name" },
  { name: "lastName", label: "Last name" },
  { name: "street", label: "Street address" },
  { name: "barangay", label: "Barangay" },
  { name: "city", label: "City" },
  { name: "province", label: "Province" },
  { name: "postal", label: "Postal code" },
];

function SectionHeading({ n, title, helper }: { n: number; title: string; helper: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="co-num" aria-hidden="true">
        {String(n).padStart(2, "0")}
      </span>
      <div>
        <h2 className="font-display text-[20px] font-700 uppercase tracking-[0.04em] text-pure-white">
          {title}
        </h2>
        <p className="mt-1.5 text-[13.5px] leading-6 text-silver">{helper}</p>
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string | undefined;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string | undefined;
  }) => React.ReactNode;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="ct-label">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? `${id}-error` : undefined,
      })}
      {error ? (
        <p id={`${id}-error`} className="ct-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(error?: boolean) {
  return error ? "co-input co-input-error" : "co-input";
}

function RadioRow({
  checked,
  onSelect,
  name,
  title,
  subtext,
  price,
  children,
}: {
  checked: boolean;
  onSelect: () => void;
  name: string;
  title: string;
  subtext?: string;
  price?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="co-option" data-on={checked ? "true" : undefined}>
      <label className="flex min-h-[72px] cursor-pointer items-center gap-4 px-5 py-5 md:px-6">
        <input type="radio" name={name} checked={checked} onChange={onSelect} className="sr-only" />
        <span aria-hidden="true" className="co-radio" />
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] text-pure-white">{title}</span>
          {subtext ? (
            <span className="mt-0.5 block text-[13px] leading-5 text-silver">{subtext}</span>
          ) : null}
        </span>
        {price ? <span className="font-display text-[15px] text-pure-white">{price}</span> : null}
      </label>
      {checked && children ? (
        <div className="border-t border-white/[0.08] px-5 py-6 md:px-6">{children}</div>
      ) : null}
    </div>
  );
}

function SummaryItems({ items }: { items: CartItem[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-4">
          <span className="relative">
            <OrderThumb item={item} size={60} />
            <span className="co-qty">{item.qty}</span>
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[14px] uppercase tracking-[0.03em] text-pure-white">
              {item.name}
            </p>
            <p className="mt-0.5 text-[12.5px] text-silver">{item.variant}</p>
          </div>
          <p className="text-[14px] text-platinum">
            {formatPHP(item.price === null ? null : item.price * item.qty)}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Page() {
  const navigate = useNavigate();
  const { items, itemCount, subtotal, clearCart } = useCart();
  const [hydrated, setHydrated] = useState(false);
  const [values, setValues] = useState<Fields>({ province: "" });
  const [errors, setErrors] = useState<Fields>({});
  const [sameBilling, setSameBilling] = useState(true);
  const [delivery, setDelivery] = useState<"standard" | "express">("standard");
  const [payment, setPayment] = useState<"cod" | "card" | "gcash" | "bank">("cod");
  const [summaryOpen, setSummaryOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  // set once the order is placed, so emptying the cart doesn't bounce back to /cart
  const placed = useRef(false);

  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    if (hydrated && itemCount === 0 && !placed.current) navigate({ to: "/cart" });
  }, [hydrated, itemCount, navigate]);

  const shipping = delivery === "express" ? 300 : shippingFor(subtotal);
  const codFee = payment === "cod" ? 100 : 0;
  const total = subtotal + shipping + codFee;

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: "" } : e));
  };

  const requiredList = useMemo(
    () =>
      sameBilling
        ? REQUIRED
        : [
            ...REQUIRED,
            { name: "bFirstName", label: "First name" },
            { name: "bLastName", label: "Last name" },
            { name: "bStreet", label: "Street address" },
            { name: "bBarangay", label: "Barangay" },
            { name: "bCity", label: "City" },
            { name: "bProvince", label: "Province" },
            { name: "bPostal", label: "Postal code" },
          ],
    [sameBilling],
  );

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Fields = {};
    for (const f of requiredList) {
      if (!(values[f.name] ?? "").trim()) {
        next[f.name] = SPECIFIC_ERRORS[f.name] ?? `Enter your ${f.label.toLowerCase()}`;
      }
    }
    if (values["email"] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values["email"])) {
      next["email"] = CO.errors.emailInvalid;
    }
    if (values["mobile"] && values["mobile"].replace(/\D/g, "").length < 10) {
      next["mobile"] = CO.errors.mobileInvalid;
    }
    if (payment === "card") {
      for (const f of [
        { name: "cardNumber", label: "Card number" },
        { name: "cardName", label: "Name on card" },
        { name: "cardExpiry", label: "Expiry" },
        { name: "cardCvc", label: "CVC" },
      ]) {
        if (!(values[f.name] ?? "").trim()) next[f.name] = `Enter the ${f.label.toLowerCase()}`;
      }
    }
    setErrors(next);
    const firstKey = Object.keys(next)[0];
    if (firstKey) {
      const el = formRef.current?.querySelector<HTMLElement>(`#f-${firstKey}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
      return;
    }

    const order = {
      items,
      subtotal,
      shipping,
      codFee,
      total,
      delivery,
      payment,
      email: values["email"] ?? "",
      address: {
        name: `${values["firstName"] ?? ""} ${values["lastName"] ?? ""}`.trim(),
        street: values["street"] ?? "",
        city: `${values["barangay"] ?? ""}, ${values["city"] ?? ""}`,
        province: `${values["province"] ?? ""} ${values["postal"] ?? ""}`.trim(),
      },
    };
    placed.current = true;
    void navigate({ to: "/order-confirmation", state: { order } as never }).then(() => clearCart());
  }

  if (itemCount === 0) {
    return (
      <>
        <CheckoutProgress current="checkout" />
        <div className="pr-shell py-24" />
      </>
    );
  }

  const summaryCard = (
    <div className="sr-panel pv-glow-card relative p-6 md:p-8">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-[18px] font-700 uppercase tracking-[0.04em] text-pure-white">
          Order summary
        </h2>
        <span className="text-[13px] leading-5 text-silver">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
      </div>
      <div className="mt-6">
        <SummaryItems items={items} />
      </div>
      <dl className="mt-6 space-y-3 border-t border-white/[0.08] pt-6 text-[14px] leading-6">
        <div className="flex justify-between">
          <dt className="text-silver">Subtotal</dt>
          <dd className="text-platinum">{formatPHP(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-silver">Shipping</dt>
          <dd className="text-platinum">{shipping === 0 ? "Free" : formatPHP(shipping)}</dd>
        </div>
        {codFee > 0 ? (
          <div className="flex justify-between">
            <dt className="text-silver">Cash on delivery fee</dt>
            <dd className="text-platinum">{formatPHP(codFee)}</dd>
          </div>
        ) : null}
        <div className="flex items-baseline justify-between border-t border-white/[0.08] pt-4">
          <dt className="text-[12px] uppercase tracking-[0.16em] text-platinum">Total</dt>
          <dd className="font-display text-[24px] text-pure-white">{formatPHP(total)}</dd>
        </div>
      </dl>
      <p className="mt-5 flex items-center gap-2 text-[12px] text-ash">
        <Lock size={13} aria-hidden="true" /> Details are sent securely.
      </p>
    </div>
  );

  const addressBlock = (prefix: "" | "b") => {
    const n = (base: string) =>
      prefix ? prefix + base.charAt(0).toUpperCase() + base.slice(1) : base;
    return (
      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <Field name={n("firstName")} label="First name" error={errors[n("firstName")]}>
          {(p) => (
            <input
              {...p}
              className={inputClass(Boolean(errors[n("firstName")]))}
              autoComplete={prefix ? "billing given-name" : "shipping given-name"}
              placeholder="Juan"
              value={values[n("firstName")] ?? ""}
              onChange={(e) => set(n("firstName"), e.target.value)}
            />
          )}
        </Field>
        <Field name={n("lastName")} label="Last name" error={errors[n("lastName")]}>
          {(p) => (
            <input
              {...p}
              className={inputClass(Boolean(errors[n("lastName")]))}
              autoComplete={prefix ? "billing family-name" : "shipping family-name"}
              placeholder="Dela Cruz"
              value={values[n("lastName")] ?? ""}
              onChange={(e) => set(n("lastName"), e.target.value)}
            />
          )}
        </Field>
        <div className="sm:col-span-2">
          <Field name={n("street")} label="Street address" error={errors[n("street")]}>
            {(p) => (
              <input
                {...p}
                className={inputClass(Boolean(errors[n("street")]))}
                autoComplete={prefix ? "billing street-address" : "shipping street-address"}
                placeholder="123 Ayala Avenue"
                value={values[n("street")] ?? ""}
                onChange={(e) => set(n("street"), e.target.value)}
              />
            )}
          </Field>
        </div>
        <Field name={n("barangay")} label="Barangay" error={errors[n("barangay")]}>
          {(p) => (
            <input
              {...p}
              className={inputClass(Boolean(errors[n("barangay")]))}
              placeholder="Bel-Air"
              value={values[n("barangay")] ?? ""}
              onChange={(e) => set(n("barangay"), e.target.value)}
            />
          )}
        </Field>
        <Field name={n("city")} label="City" error={errors[n("city")]}>
          {(p) => (
            <input
              {...p}
              className={inputClass(Boolean(errors[n("city")]))}
              autoComplete={prefix ? "billing address-level2" : "shipping address-level2"}
              placeholder="Makati"
              value={values[n("city")] ?? ""}
              onChange={(e) => set(n("city"), e.target.value)}
            />
          )}
        </Field>
        <Field name={n("province")} label="Province" error={errors[n("province")]}>
          {(p) => (
            <select
              {...p}
              className={inputClass(Boolean(errors[n("province")]))}
              autoComplete={prefix ? "billing address-level1" : "shipping address-level1"}
              value={values[n("province")] ?? ""}
              onChange={(e) => set(n("province"), e.target.value)}
            >
              <option value="">Select a province</option>
              {PROVINCES.map((pr) => (
                <option key={pr} value={pr}>
                  {pr}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field name={n("postal")} label="Postal code" error={errors[n("postal")]}>
          {(p) => (
            <input
              {...p}
              className={inputClass(Boolean(errors[n("postal")]))}
              inputMode="numeric"
              autoComplete={prefix ? "billing postal-code" : "shipping postal-code"}
              placeholder="1209"
              value={values[n("postal")] ?? ""}
              onChange={(e) => set(n("postal"), e.target.value)}
            />
          )}
        </Field>
      </div>
    );
  };

  return (
    <>
      <CheckoutProgress current="checkout" />
      <div className="relative isolate" style={tintVars(DEFAULT_TINT)}>
        <Ambient tint={DEFAULT_TINT} className="-z-10 opacity-60" />
        <div className="pr-shell py-10 lg:py-14">
          <div className="pr-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="mb-8 lg:hidden">
                <button
                  type="button"
                  onClick={() => setSummaryOpen((o) => !o)}
                  aria-expanded={summaryOpen}
                  className="flex w-full items-center justify-between rounded-[18px] border border-white/[0.1] bg-white/[0.03] px-5 py-4"
                >
                  <span className="text-[13px] uppercase tracking-[0.12em] text-platinum">
                    Order summary {summaryOpen ? "−" : "+"}
                  </span>
                  <span className="text-[14px] text-pure-white">{formatPHP(total)}</span>
                </button>
                {summaryOpen ? <div className="mt-4">{summaryCard}</div> : null}
              </div>

              <p className="pv-ref">
                <span aria-hidden="true" className="pv-ref-rule" />
                <Lock size={12} aria-hidden="true" /> Secure checkout
              </p>
              <h1 className="pv-title mt-4 text-[44px] md:text-[60px]">
                <span data-accent="true">{CO.heading}</span>
              </h1>

              <form ref={formRef} onSubmit={submit} noValidate className="mt-10">
                <section className="border-b border-white/[0.08] pb-12">
                  <SectionHeading n={1} title={CO.sections.contact} helper={CO.helpers.contact} />
                  <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <Field name="email" label="Email address" error={errors["email"]}>
                      {(p) => (
                        <input
                          {...p}
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          className={inputClass(Boolean(errors["email"]))}
                          placeholder="you@example.com"
                          value={values["email"] ?? ""}
                          onChange={(e) => set("email", e.target.value)}
                        />
                      )}
                    </Field>
                    <Field name="mobile" label="Mobile number" error={errors["mobile"]}>
                      {(p) => (
                        <input
                          {...p}
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          className={inputClass(Boolean(errors["mobile"]))}
                          placeholder="+63 9XX XXX XXXX"
                          value={values["mobile"] ?? ""}
                          onChange={(e) => set("mobile", e.target.value)}
                        />
                      )}
                    </Field>
                  </div>
                  <label className="mt-6 flex items-center gap-3 text-[14px] leading-6 text-silver">
                    <input type="checkbox" className="co-check" />
                    Email me about new releases
                  </label>
                </section>

                <section className="border-b border-white/[0.08] py-12">
                  <SectionHeading n={2} title={CO.sections.shipping} helper={CO.helpers.shipping} />
                  {addressBlock("")}
                  <div className="mt-8">
                    <label htmlFor="f-notes" className="ct-label">
                      Delivery notes (optional)
                    </label>
                    <textarea
                      id="f-notes"
                      rows={3}
                      className="co-input co-textarea"
                      placeholder="Gate code, landmark, preferred delivery time"
                      value={values["notes"] ?? ""}
                      onChange={(e) => set("notes", e.target.value)}
                    />
                  </div>
                  <label className="mt-6 flex items-center gap-3 text-[14px] leading-6 text-silver">
                    <input
                      type="checkbox"
                      checked={sameBilling}
                      onChange={(e) => setSameBilling(e.target.checked)}
                      className="co-check"
                    />
                    Billing address is the same as shipping
                  </label>
                  {!sameBilling ? (
                    <div className="pr-reveal mt-8 border-t border-white/[0.08] pt-8">
                      <h3 className="font-display text-[15px] uppercase tracking-[0.04em] text-pure-white">
                        Billing address
                      </h3>
                      {addressBlock("b")}
                    </div>
                  ) : null}
                </section>

                <section className="border-b border-white/[0.08] py-12">
                  <SectionHeading n={3} title={CO.sections.delivery} helper={CO.helpers.delivery} />
                  <div className="mt-8 space-y-4">
                    <RadioRow
                      name="delivery"
                      checked={delivery === "standard"}
                      onSelect={() => setDelivery("standard")}
                      title="Standard delivery"
                      subtext="3–5 business days"
                      price="Free"
                    />
                    <RadioRow
                      name="delivery"
                      checked={delivery === "express"}
                      onSelect={() => setDelivery("express")}
                      title="Express delivery"
                      subtext="1–2 business days"
                      price="₱300.00"
                    />
                  </div>
                </section>

                <section className="py-12">
                  <SectionHeading n={4} title={CO.sections.payment} helper={CO.helpers.payment} />
                  <div className="mt-8 space-y-4">
                    <RadioRow
                      name="payment"
                      checked={payment === "cod"}
                      onSelect={() => setPayment("cod")}
                      title="Cash on delivery"
                      subtext={CO.paymentSubtexts.cod}
                    />
                    <RadioRow
                      name="payment"
                      checked={payment === "card"}
                      onSelect={() => setPayment("card")}
                      title="Credit or debit card"
                      subtext={CO.paymentSubtexts.card}
                    >
                      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <Field name="cardNumber" label="Card number" error={errors["cardNumber"]}>
                            {(p) => (
                              <div className="flex items-center gap-3">
                                <input
                                  {...p}
                                  inputMode="numeric"
                                  autoComplete="cc-number"
                                  className={inputClass(Boolean(errors["cardNumber"]))}
                                  placeholder="0000 0000 0000 0000"
                                  value={values["cardNumber"] ?? ""}
                                  onChange={(e) => set("cardNumber", e.target.value)}
                                />
                              </div>
                            )}
                          </Field>
                        </div>
                        <div className="sm:col-span-2">
                          <Field name="cardName" label="Name on card" error={errors["cardName"]}>
                            {(p) => (
                              <input
                                {...p}
                                autoComplete="cc-name"
                                className={inputClass(Boolean(errors["cardName"]))}
                                placeholder="Juan Dela Cruz"
                                value={values["cardName"] ?? ""}
                                onChange={(e) => set("cardName", e.target.value)}
                              />
                            )}
                          </Field>
                        </div>
                        <Field
                          name="cardExpiry"
                          label="Expiry (MM/YY)"
                          error={errors["cardExpiry"]}
                        >
                          {(p) => (
                            <input
                              {...p}
                              inputMode="numeric"
                              autoComplete="cc-exp"
                              className={inputClass(Boolean(errors["cardExpiry"]))}
                              placeholder="MM/YY"
                              value={values["cardExpiry"] ?? ""}
                              onChange={(e) => set("cardExpiry", e.target.value)}
                            />
                          )}
                        </Field>
                        <Field name="cardCvc" label="CVC" error={errors["cardCvc"]}>
                          {(p) => (
                            <div className="flex items-center gap-3">
                              <input
                                {...p}
                                inputMode="numeric"
                                autoComplete="cc-csc"
                                className={inputClass(Boolean(errors["cardCvc"]))}
                                placeholder="123"
                                value={values["cardCvc"] ?? ""}
                                onChange={(e) => set("cardCvc", e.target.value)}
                              />
                            </div>
                          )}
                        </Field>
                      </div>
                    </RadioRow>
                    <RadioRow
                      name="payment"
                      checked={payment === "gcash"}
                      onSelect={() => setPayment("gcash")}
                      title="GCash"
                      subtext={CO.paymentSubtexts.gcash}
                    >
                      <p className="text-[13px] leading-5 text-silver">{CO.paymentDetails.gcash}</p>
                    </RadioRow>
                    <RadioRow
                      name="payment"
                      checked={payment === "bank"}
                      onSelect={() => setPayment("bank")}
                      title="Bank transfer"
                      subtext={CO.paymentSubtexts.bank}
                    >
                      <p className="text-[13px] leading-5 text-silver">{CO.paymentDetails.bank}</p>
                    </RadioRow>
                  </div>
                </section>

                <button
                  type="submit"
                  className="sr-btn pv-shine h-14 w-full justify-center text-[13px]"
                >
                  <Lock size={14} aria-hidden="true" />
                  {CO.placeOrder}
                </button>
                <p className="mt-4 text-center text-[12.5px] leading-5 text-ash">
                  {CO.terms.before}
                  <Link
                    to="/warranty-service"
                    className="text-platinum underline underline-offset-4 hover:text-[rgb(var(--lx))]"
                  >
                    {CO.terms.link}
                  </Link>
                  {CO.terms.after}
                </p>
              </form>
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <div className="lg:sticky lg:top-[120px]">{summaryCard}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
