import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { WireHeading, WireText, WireImage } from "@/components/wire";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Paul Rohanson" },
      {
        name: "description",
        content:
          "Search frequently asked questions, message Paul Rohanson client care, and find boutique details and opening hours.",
      },
      { property: "og:title", content: "Contact — Paul Rohanson" },
      {
        property: "og:description",
        content:
          "Search frequently asked questions, message Paul Rohanson client care, and find boutique details and opening hours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const CATEGORIES = [
  "Orders and shipping",
  "Returns and exchanges",
  "Warranty and service",
  "Product and sizing",
  "Account and payment",
] as const;

type Category = (typeof CATEGORIES)[number];

const FAQ_KEYWORDS: Record<Category, string[][]> = {
  "Orders and shipping": [
    ["delivery", "shipping", "time", "order"],
    ["tracking", "order", "shipping"],
    ["international", "shipping", "duties"],
    ["change", "order", "address"],
  ],
  "Returns and exchanges": [
    ["return", "window", "policy"],
    ["exchange", "size", "strap"],
    ["refund", "payment", "time"],
    ["return", "shipping", "cost"],
  ],
  "Warranty and service": [
    ["warranty", "coverage", "years"],
    ["service", "interval", "movement"],
    ["repair", "water", "damage"],
    ["register", "watch", "serial"],
  ],
  "Product and sizing": [
    ["case", "size", "wrist"],
    ["strap", "material", "options"],
    ["water", "resistance", "swimming"],
    ["movement", "accuracy", "automatic"],
  ],
  "Account and payment": [
    ["account", "password", "login"],
    ["payment", "methods", "card"],
    ["invoice", "receipt", "vat"],
    ["installments", "payment", "plan"],
  ],
};

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 text-silver transition-transform duration-200 motion-reduce:transition-none ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="M3 6L8 11L13 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Magnifier() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-ash">
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 13L17 17" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Check() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-success">
      <path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Page() {
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIES.map((cat) => {
      const rows = FAQ_KEYWORDS[cat].map((kw, i) => ({
        id: `${slugify(cat)}-${i}`,
        keywords: kw,
        match: q.length > 0 && (kw.some((k) => k.includes(q)) || cat.toLowerCase().includes(q)),
      }));
      const visible = q.length === 0 ? rows : rows.filter((r) => r.match);
      return { cat, rows: visible };
    }).filter((g) => g.rows.length > 0);
  }, [query]);

  return (
    <div className="pb-24">
      <Intro query={query} setQuery={setQuery} />
      <Faq groups={groups} clear={() => setQuery("")} searching={query.trim().length > 0} />
      <ContactSection />
      <Social />
    </div>
  );
}

function Intro({ query, setQuery }: { query: string; setQuery: (v: string) => void }) {
  return (
    <section aria-label="Intro" className="pt-24">
      <div className="pr-shell">
        <div className="pr-container">
          <nav aria-label="Breadcrumb" className="mb-10 text-caption text-silver">
            <Link to="/" className="hover:text-platinum">
              Home
            </Link>
            <span className="px-2">/</span>
            <span>Contact</span>
          </nav>
          <WireHeading lines={1} width="40%" />
          <WireText lines={2} className="mt-8" />

          <div className="relative mt-10">
            <label htmlFor="faq-search" className="sr-only">
              Search questions
            </label>
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
              <Magnifier />
            </span>
            <input
              id="faq-search"
              type="search"
              autoComplete="off"
              placeholder="Search questions"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-14 w-full rounded-[2px] border border-gunmetal bg-transparent pl-12 pr-4 text-[14px] text-platinum placeholder:text-ash focus:border-electric-purple focus:outline-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

type Group = { cat: Category; rows: { id: string; match: boolean }[] };

function Faq({ groups, clear, searching }: { groups: Group[]; clear: () => void; searching: boolean }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState<string>(slugify(CATEGORIES[0]));

  useEffect(() => {
    const ids = groups.map((g) => slugify(g.cat));
    const els = ids
      .map((id) => document.getElementById(`faq-${id}`))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0]!.target.id.replace("faq-", ""));
      },
      { rootMargin: "-160px 0px -60% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [groups]);

  function goTo(id: string) {
    const el = document.getElementById(`faq-${id}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 160;
    window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setActive(id);
  }

  return (
    <section aria-label="Frequently asked questions" className="pr-section">
      <div className="pr-shell">
        <div className="pr-container">
          {/* Mobile chip row */}
          <div className="-mx-6 mb-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 lg:hidden">
            {CATEGORIES.map((c) => {
              const id = slugify(c);
              const isActive = active === id;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => goTo(id)}
                  className={`snap-start whitespace-nowrap rounded-[2px] border px-4 py-2 text-caption ${
                    isActive ? "border-electric-purple text-pure-white" : "border-hairline text-silver hover:text-platinum"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <div className="grid gap-12 lg:grid-cols-12">
            <nav aria-label="FAQ categories" className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-[160px]">
                {CATEGORIES.map((c) => {
                  const id = slugify(c);
                  const isActive = active === id;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => goTo(id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`block w-full border-b border-hairline py-4 pl-4 text-left text-body ${
                        isActive
                          ? "border-l-2 border-l-electric-purple text-pure-white"
                          : "text-silver hover:text-platinum"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </nav>

            <div className="lg:col-span-9">
              {groups.length === 0 ? (
                <div className="py-24 text-center">
                  <p className="text-body text-platinum">No questions match that search</p>
                  <button
                    type="button"
                    onClick={clear}
                    className="mt-4 text-caption text-silver underline underline-offset-4 hover:text-pure-white"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                groups.map((g) => (
                  <div key={g.cat} id={`faq-${slugify(g.cat)}`} className="mb-16 scroll-mt-[160px]">
                    <h3 className="text-h3 text-pure-white">{g.cat}</h3>
                    <div className="mt-6">
                      {g.rows.map((row) => {
                        const isOpen = Boolean(open[row.id]);
                        return (
                          <div
                            key={row.id}
                            className={`border-b border-hairline ${
                              searching && row.match ? "border-l border-l-electric-purple pl-4" : ""
                            }`}
                          >
                            <h4>
                              <button
                                type="button"
                                id={`${row.id}-button`}
                                aria-expanded={isOpen}
                                aria-controls={`${row.id}-panel`}
                                onClick={() => setOpen((o) => ({ ...o, [row.id]: !o[row.id] }))}
                                className="flex w-full items-center justify-between gap-6 py-6 text-left"
                              >
                                <WireHeading lines={1} width="70%" className="flex-1" />
                                <Chevron open={isOpen} />
                              </button>
                            </h4>
                            <div
                              id={`${row.id}-panel`}
                              role="region"
                              aria-labelledby={`${row.id}-button`}
                              hidden={!isOpen}
                              className="pb-6"
                            >
                              <WireText lines={3} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type FieldName = "firstName" | "lastName" | "email" | "subject" | "orderNumber" | "message";

const SUBJECTS = [
  "General enquiry",
  "Order status",
  "Returns",
  "Warranty and service",
  "Press",
  "Partnerships",
];

const CLIENT_CARE = ["Hours", "Telephone", "Email", "Response time"];

function ContactSection() {
  return (
    <section aria-label="Contact form and service information" className="border-t border-hairline pt-24">
      <div className="pr-shell">
        <div className="pr-container">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-[160px]">
                <h3 className="text-h3 text-pure-white">Client care</h3>
                <div className="mt-8">
                  {CLIENT_CARE.map((k) => (
                    <div key={k} className="flex items-center gap-6 border-b border-hairline py-4">
                      <span className="w-32 shrink-0 text-caption text-silver">{k}</span>
                      <WireText lines={1} className="flex-1" />
                    </div>
                  ))}
                </div>
                <div className="my-10 h-px w-full bg-hairline" />
                <h3 className="text-h3 text-pure-white">Boutique</h3>
                <WireText lines={3} className="mt-6" />
                <WireImage ratio="3:2" label="Map — boutique location" className="mt-8" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [values, setValues] = useState<Record<FieldName, string>>({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    orderNumber: "",
    message: "",
  });
  const [copy, setCopy] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function set(name: FieldName, v: string) {
    setValues((s) => ({ ...s, [name]: v }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Partial<Record<FieldName, string>> = {};
    if (!values.firstName.trim()) next.firstName = "Enter your first name";
    if (!values.lastName.trim()) next.lastName = "Enter your last name";
    if (!values.email.trim()) next.email = "Enter your email address";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) next.email = "Enter a valid email address";
    if (!values.subject) next.subject = "Choose a subject";
    if (!values.message.trim()) next.message = "Enter a message";
    setErrors(next);

    const first = (Object.keys(next) as FieldName[])[0];
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`#cf-${first}`);
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      el?.focus({ preventScroll: true });
      return;
    }
    setSent(true);
  }

  const fieldClass = (err?: string) =>
    `h-12 w-full rounded-[2px] border-0 border-b bg-transparent text-[14px] text-platinum placeholder:text-ash focus:outline-none ${
      err ? "border-error" : "border-gunmetal focus:border-electric-purple"
    }`;

  if (sent) {
    return (
      <div>
        <div className="flex items-center gap-3">
          <Check />
          <h3 className="text-h3 text-pure-white">Message sent</h3>
        </div>
        <p className="mt-4 text-body text-silver">We reply within one business day.</p>
      </div>
    );
  }

  return (
    <>
      <h2 className="text-h2">Send a message</h2>
      <form ref={formRef} noValidate onSubmit={submit} className="mt-10 flex flex-col gap-8">
        <div className="grid gap-8 sm:grid-cols-2">
          <Field
            name="firstName"
            label="First name"
            autoComplete="given-name"
            value={values.firstName}
            error={errors.firstName}
            onChange={set}
            fieldClass={fieldClass}
          />
          <Field
            name="lastName"
            label="Last name"
            autoComplete="family-name"
            value={values.lastName}
            error={errors.lastName}
            onChange={set}
            fieldClass={fieldClass}
          />
        </div>

        <Field
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={set}
          fieldClass={fieldClass}
        />

        <div>
          <label htmlFor="cf-subject" className="block text-caption text-silver">
            Subject
          </label>
          <select
            id="cf-subject"
            value={values.subject}
            autoComplete="off"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "cf-subject-error" : undefined}
            onChange={(e) => set("subject", e.target.value)}
            className={`${fieldClass(errors.subject)} mt-2`}
          >
            <option value="">Select a subject</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.subject ? (
            <p id="cf-subject-error" className="mt-2 text-caption text-error">
              {errors.subject}
            </p>
          ) : null}
        </div>

        <Field
          name="orderNumber"
          label="Order number (optional)"
          autoComplete="off"
          value={values.orderNumber}
          onChange={set}
          fieldClass={fieldClass}
        />

        <div>
          <label htmlFor="cf-message" className="block text-caption text-silver">
            Message
          </label>
          <textarea
            id="cf-message"
            rows={6}
            value={values.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "cf-message-error" : undefined}
            onChange={(e) => set("message", e.target.value)}
            className={`mt-2 w-full rounded-[2px] border-0 border-b bg-transparent py-2 text-[14px] text-platinum placeholder:text-ash focus:outline-none ${
              errors.message ? "border-error" : "border-gunmetal focus:border-electric-purple"
            }`}
          />
          {errors.message ? (
            <p id="cf-message-error" className="mt-2 text-caption text-error">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          <input
            id="cf-copy"
            type="checkbox"
            checked={copy}
            onChange={(e) => setCopy(e.target.checked)}
            className="h-4 w-4 rounded-[2px] border border-gunmetal bg-transparent accent-[var(--color-deep-purple)]"
          />
          <label htmlFor="cf-copy" className="text-caption text-silver">
            Send me a copy of this message
          </label>
        </div>

        <button
          type="submit"
          className="h-14 w-full rounded-[2px] bg-deep-purple px-8 text-[14px] text-pure-white sm:w-auto"
        >
          Send message
        </button>
      </form>
    </>
  );
}

function Field({
  name,
  label,
  type = "text",
  autoComplete,
  value,
  error,
  onChange,
  fieldClass,
}: {
  name: FieldName;
  label: string;
  type?: string;
  autoComplete?: string;
  value: string;
  error?: string | undefined;
  onChange: (name: FieldName, v: string) => void;
  fieldClass: (err?: string) => string;
}) {
  const id = `cf-${name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-caption text-silver">
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(name, e.target.value)}
        className={`${fieldClass(error)} mt-2`}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-caption text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const SOCIALS = [
  { label: "Social 01", name: "Instagram" },
  { label: "Social 02", name: "YouTube" },
  { label: "Social 03", name: "Facebook" },
  { label: "Social 04", name: "X" },
];

function Social() {
  return (
    <section aria-label="Follow" className="mt-24 border-t border-hairline py-24">
      <div className="pr-shell">
        <div className="pr-container">
          <h2 className="text-h2">Follow</h2>
          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {SOCIALS.map((s) => (
              <div key={s.name}>
                <div className="relative">
                  <WireImage ratio="1:1" label={s.label} />
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gunmetal"
                  />
                </div>
                <p className="mt-4 text-caption text-silver">{s.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
