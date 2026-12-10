import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check,
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Twitter,
  X,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { Ambient } from "@/components/showroom";
import { Eyebrow, LUXE_HEADING, Reveal } from "@/components/luxe";
import { DEFAULT_TINT, tintVars } from "@/data/tints";
import { cn } from "@/lib/utils";
import { SUPPORT } from "@/content/support";
import { FOOTER } from "@/content/footer";

const C = SUPPORT.contact;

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

const CATEGORIES = C.faq.categories.map((c) => c.name);

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Icon for each client-care row, by its label in content. */
const CARE_ICONS: Record<string, LucideIcon> = {
  Hours: Clock,
  Telephone: Phone,
  Email: Mail,
  "Response time": MessageCircle,
};

function Page() {
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return C.faq.categories
      .map((category) => {
        const rows = category.entries.map((entry, i) => ({
          id: `${slugify(category.name)}-${i}`,
          question: entry.question,
          answer: entry.answer,
          match:
            q.length > 0 &&
            (entry.question.toLowerCase().includes(q) ||
              entry.answer.toLowerCase().includes(q) ||
              category.name.toLowerCase().includes(q)),
        }));
        const visible = q.length === 0 ? rows : rows.filter((r) => r.match);
        return { cat: category.name, rows: visible };
      })
      .filter((g) => g.rows.length > 0);
  }, [query]);

  const matches = groups.reduce((n, g) => n + g.rows.length, 0);

  return (
    <div className="relative isolate overflow-hidden pb-24" style={tintVars(DEFAULT_TINT)}>
      <Intro query={query} setQuery={setQuery} matches={matches} />
      <Faq groups={groups} clear={() => setQuery("")} searching={query.trim().length > 0} />
      <ContactSection />
    </div>
  );
}

/* ── Intro: title, question search, client care at a glance ─────── */

function Intro({
  query,
  setQuery,
  matches,
}: {
  query: string;
  setQuery: (v: string) => void;
  matches: number;
}) {
  const words = C.intro.heading.split(" ");
  const jump = (name: string) => {
    const el = document.getElementById(`faq-${slugify(name)}`);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 120,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <section aria-labelledby="contact-h" className="relative">
      <Ambient tint={DEFAULT_TINT} className="-z-10" />
      <div className="pr-shell pb-12 pt-14 lg:pb-20 lg:pt-16">
        <div className="pr-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="pv-copy lg:col-span-7">
            <nav aria-label="Breadcrumb" className="sr-label">
              <Link to="/" className="hover:text-platinum">
                Home
              </Link>
              <span className="px-2">/</span>
              <span className="text-silver">Contact</span>
            </nav>
            <h1 id="contact-h" className="pv-title mt-6 text-[48px] md:text-[72px] xl:text-[88px]">
              <span className="block">{words.slice(0, -1).join(" ")}</span>
              <span className="block" data-accent="true">
                {words.at(-1)}
              </span>
            </h1>
            <p className="mt-5 max-w-[48ch] text-[15.5px] leading-[1.7] text-silver">
              {C.intro.body}
            </p>

            <label htmlFor="faq-search" className="sr-only">
              Search questions
            </label>
            <div className="sx-field ct-search mt-9">
              <Search size={20} aria-hidden="true" className="sx-field-icon" />
              <input
                id="faq-search"
                type="search"
                autoComplete="off"
                enterKeyHint="search"
                placeholder="Search questions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="sx-input"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="sr-round shrink-0"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
              <span aria-hidden="true" className="sx-field-line" />
            </div>
            <p className="mt-3 h-5 text-[12px] text-ash" aria-live="polite">
              {query.trim() ? `${matches} ${matches === 1 ? "answer" : "answers"} found` : ""}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" onClick={() => jump(c)} className="sr-chip px-4">
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* client care at a glance */}
          <aside aria-labelledby="care-h" className="lg:col-span-5 lg:pt-16">
            <div className="sr-panel pv-glow-card relative p-6 md:p-8">
              <p className="pv-eyebrow">
                <span className="pv-live-dot" aria-hidden="true" />
                Direct line
                <span aria-hidden="true" className="pv-eyebrow-rule" />
              </p>
              <h2
                id="care-h"
                style={{ fontWeight: 800 }}
                className={cn(LUXE_HEADING, "mt-4 !text-[30px]")}
              >
                {C.clientCare.heading}
              </h2>
              <dl className="mt-6">
                {Object.entries(C.clientCare.values).map(([k, v]) => {
                  const Icon = CARE_ICONS[k] ?? Clock;
                  return (
                    <div key={k} className="ct-care-row">
                      <span className="ct-care-icon" aria-hidden="true">
                        <Icon size={15} />
                      </span>
                      <dt className="sr-label">{k}</dt>
                      <dd className="text-[14.5px] text-platinum">{v}</dd>
                    </div>
                  );
                })}
              </dl>
              <a href="#write" className="sr-btn pv-shine mt-7 w-full justify-center">
                Send a message <ChevronRight size={14} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────────────── */

type Group = {
  cat: string;
  rows: { id: string; question: string; answer: string; match: boolean }[];
};

function Faq({
  groups,
  clear,
  searching,
}: {
  groups: Group[];
  clear: () => void;
  searching: boolean;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState<string>(slugify(CATEGORIES[0]!));

  useEffect(() => {
    const els = groups
      .map((g) => document.getElementById(`faq-${slugify(g.cat)}`))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0]!.target.id.replace("faq-", ""));
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [groups]);

  function goTo(id: string) {
    const el = document.getElementById(`faq-${id}`);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 120,
      behavior: reduce ? "auto" : "smooth",
    });
    setActive(id);
  }

  return (
    <section aria-labelledby="faq-h" className="pr-shell py-16 lg:py-24">
      <Reveal className="pr-container">
        <Eyebrow n="01" label="Questions" />
        <h2 id="faq-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
          Asked most often
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <nav aria-label="FAQ categories" className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-[120px]">
              {CATEGORIES.map((c, i) => {
                const id = slugify(c);
                const on = active === id;
                return (
                  <li key={c}>
                    <button
                      type="button"
                      onClick={() => goTo(id)}
                      aria-current={on ? "true" : undefined}
                      data-active={on ? "true" : undefined}
                      className="ct-cat"
                    >
                      <span className="ct-cat-n">{pad(i + 1)}</span>
                      {c}
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="lg:col-span-9">
            {groups.length === 0 ? (
              <div className="flex flex-col items-center py-20 text-center">
                <span className="sx-empty-icon" aria-hidden="true">
                  <Search size={24} strokeWidth={1.5} />
                </span>
                <p className="mt-6 font-display text-[22px] uppercase text-pure-white">
                  {C.faq.empty.heading}
                </p>
                <button type="button" onClick={clear} className="sr-btn sr-btn-ghost mt-6">
                  {C.faq.empty.link}
                </button>
              </div>
            ) : (
              groups.map((g) => {
                const n = CATEGORIES.indexOf(g.cat) + 1;
                return (
                  <div
                    key={g.cat}
                    id={`faq-${slugify(g.cat)}`}
                    className="mb-14 scroll-mt-[120px] last:mb-0"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="ct-group-n">{pad(n)}</span>
                      <h3 className="font-display text-[22px] font-700 uppercase tracking-[0.03em] text-pure-white md:text-[26px]">
                        {g.cat}
                      </h3>
                      <span className="ml-auto hidden whitespace-nowrap text-[11px] uppercase tracking-[0.14em] text-ash sm:inline">
                        {g.rows.length} {g.rows.length === 1 ? "question" : "questions"}
                      </span>
                    </div>
                    <div className="mt-5 border-t border-white/[0.08]">
                      {g.rows.map((row) => (
                        <Question
                          key={row.id}
                          id={row.id}
                          open={Boolean(open[row.id]) || (searching && row.match)}
                          onToggle={() => setOpen((o) => ({ ...o, [row.id]: !o[row.id] }))}
                          question={row.question}
                          answer={row.answer}
                          highlighted={searching && row.match}
                        />
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Question({
  id,
  open,
  onToggle,
  question,
  answer,
  highlighted,
}: {
  id: string;
  open: boolean;
  onToggle: () => void;
  question: string;
  answer: string;
  highlighted: boolean;
}) {
  return (
    <div
      className="ct-q"
      data-open={open ? "true" : undefined}
      data-hit={highlighted ? "true" : undefined}
    >
      <h4>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="ct-q-btn"
        >
          <span>{question}</span>
          <span className="ct-q-icon" aria-hidden="true">
            <Plus size={16} />
          </span>
        </button>
      </h4>
      {/* grid-rows 0fr → 1fr animates the height without measuring */}
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className="ct-q-panel">
        <div className="min-h-0 overflow-hidden">
          <p className="ct-q-answer">{answer}</p>
        </div>
      </div>
    </div>
  );
}

/* ── Contact form, boutique, follow ───────────────────────────────── */

type FieldName = "firstName" | "lastName" | "email" | "subject" | "orderNumber" | "message";

const SUBJECTS = [
  "General enquiry",
  "Order status",
  "Returns",
  "Warranty and service",
  "Press",
  "Partnerships",
];

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Instagram,
  YouTube: Youtube,
  Facebook,
  X: Twitter,
};

/** Official profiles from the footer content; ones without a link yet are left out. */
const SOCIALS = FOOTER.social
  .filter((s) => s.href !== "#")
  .map((s) => ({ name: s.label, href: s.href, icon: SOCIAL_ICONS[s.label] ?? Facebook }));
const SOCIALS_PENDING = FOOTER.social.length - SOCIALS.length;

function ContactSection() {
  return (
    <section
      id="write"
      aria-labelledby="write-h"
      className="relative scroll-mt-24 border-t border-white/[0.06]"
    >
      <div aria-hidden="true" className="cl-wash cl-wash-left" />
      <div className="pr-shell relative py-16 lg:py-24">
        <Reveal className="pr-container grid gap-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5 lg:pt-[92px]">
            {/* boutique */}
            <div className="ct-boutique">
              <span className="ct-boutique-pin" aria-hidden="true">
                <MapPin size={20} />
              </span>
              <p className="pv-eyebrow mt-6">
                Visit
                <span aria-hidden="true" className="pv-eyebrow-rule" />
              </p>
              <h3
                style={{ fontWeight: 800 }}
                className="mt-3 font-display text-[26px] uppercase text-pure-white"
              >
                {C.boutique.heading}
              </h3>
              <p className="mt-2 text-[14.5px] text-silver">{C.boutique.address}</p>
              <p className="mt-1 text-[12.5px] text-ash">
                Until it opens, client care can arrange a viewing.
              </p>
            </div>

            {/* follow */}
            <div className="ct-follow">
              <p className="pv-eyebrow">
                {C.social.heading}
                <span aria-hidden="true" className="pv-eyebrow-rule" />
              </p>
              <ul className="mt-4 flex flex-col gap-2">
                {SOCIALS.map(({ name, href, icon: Icon }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ct-social-link"
                    >
                      <span className="ct-boutique-pin !h-10 !w-10" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] text-pure-white">{name}</span>
                        <span className="block truncate text-[12px] text-ash">
                          {href.replace(/^https?:\/\/(www\.)?/, "")}
                        </span>
                      </span>
                      <ChevronRight size={16} aria-hidden="true" className="ct-social-arrow" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              {SOCIALS_PENDING > 0 && (
                <p className="mt-3 text-[11.5px] text-ash">More profiles coming soon.</p>
              )}
            </div>
          </div>
        </Reveal>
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
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email))
      next.email = "Enter a valid email address";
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

  if (sent) {
    return (
      <div className="ct-sent">
        <span className="ct-sent-icon" aria-hidden="true">
          <Check size={26} />
        </span>
        <h2 style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-6")}>
          {C.form.success.heading}
        </h2>
        <p className="mt-3 text-[15px] text-silver">{C.form.success.body}</p>
      </div>
    );
  }

  return (
    <>
      <Eyebrow n="02" label="Write to us" />
      <h2 id="write-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
        {C.form.heading}
      </h2>
      <form ref={formRef} noValidate onSubmit={submit} className="mt-10 flex flex-col gap-7">
        <div className="grid gap-7 sm:grid-cols-2">
          <Field
            name="firstName"
            label="First name"
            autoComplete="given-name"
            value={values.firstName}
            error={errors.firstName}
            onChange={set}
          />
          <Field
            name="lastName"
            label="Last name"
            autoComplete="family-name"
            value={values.lastName}
            error={errors.lastName}
            onChange={set}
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
        />

        {/* subject: one tap instead of a dropdown */}
        <fieldset>
          <legend className="ct-label">Subject</legend>
          <div
            id="cf-subject"
            tabIndex={-1}
            className="mt-3 flex flex-wrap gap-2"
            aria-describedby={errors.subject ? "cf-subject-error" : undefined}
          >
            {SUBJECTS.map((s) => (
              <label
                key={s}
                className="ct-subject"
                data-active={values.subject === s ? "true" : undefined}
              >
                <input
                  type="radio"
                  name="subject"
                  value={s}
                  checked={values.subject === s}
                  onChange={() => set("subject", s)}
                  className="sr-only"
                />
                {s}
              </label>
            ))}
          </div>
          {errors.subject ? (
            <p id="cf-subject-error" className="ct-error">
              {errors.subject}
            </p>
          ) : null}
        </fieldset>

        <Field
          name="orderNumber"
          label="Order number (optional)"
          autoComplete="off"
          value={values.orderNumber}
          onChange={set}
        />

        <div className="ct-field" data-error={errors.message ? "true" : undefined}>
          <label htmlFor="cf-message" className="ct-label">
            Message
          </label>
          <span className="ct-box">
            <textarea
              id="cf-message"
              rows={5}
              value={values.message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "cf-message-error" : undefined}
              onChange={(e) => set("message", e.target.value)}
              className="ct-input ct-textarea"
            />
            <span aria-hidden="true" className="ct-line" />
          </span>
          {errors.message ? (
            <p id="cf-message-error" className="ct-error">
              {errors.message}
            </p>
          ) : null}
        </div>

        <label
          htmlFor="cf-copy"
          className="flex cursor-pointer items-center gap-3 text-[13px] text-silver"
        >
          <input
            id="cf-copy"
            type="checkbox"
            checked={copy}
            onChange={(e) => setCopy(e.target.checked)}
            className="sr-only"
          />
          <span className="ct-check" data-on={copy ? "true" : undefined} aria-hidden="true">
            {copy && <Check size={11} strokeWidth={3} />}
          </span>
          Send me a copy of this message
        </label>

        <div>
          <button type="submit" className="sr-btn pv-shine h-12 px-9">
            {C.form.button} <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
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
}: {
  name: FieldName;
  label: string;
  type?: string;
  autoComplete?: string;
  value: string;
  error?: string | undefined;
  onChange: (name: FieldName, v: string) => void;
}) {
  const id = `cf-${name}`;
  return (
    <div className="ct-field" data-error={error ? "true" : undefined}>
      <label htmlFor={id} className="ct-label">
        {label}
      </label>
      <span className="ct-box">
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(e) => onChange(name, e.target.value)}
          className="ct-input"
        />
        <span aria-hidden="true" className="ct-line" />
      </span>
      {error ? (
        <p id={`${id}-error`} className="ct-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
