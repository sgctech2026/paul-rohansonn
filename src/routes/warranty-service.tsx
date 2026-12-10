import { useState } from "react";
import {
  Check,
  ChevronRight,
  Headset,
  MapPin,
  PackageCheck,
  ScanSearch,
  ShieldCheck,
  Truck,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { Ambient } from "@/components/showroom";
import { Bezel, Eyebrow, LUXE_HEADING, Reveal } from "@/components/luxe";
import { DEFAULT_TINT, tintVars } from "@/data/tints";
import { cn } from "@/lib/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SUPPORT as SUPPORT_CONTENT } from "@/content/support";

const W = SUPPORT_CONTENT.warranty;

const SUPPORT_ICONS: LucideIcon[] = [Headset, Wrench, MapPin];

export const Route = createFileRoute("/warranty-service")({
  head: () => ({
    meta: [
      { title: "Warranty & Service — Paul Rohanson" },
      {
        name: "description",
        content:
          "Two-year warranty coverage, servicing steps, service options and watch registration for Paul Rohanson timepieces.",
      },
      { property: "og:title", content: "Warranty & Service — Paul Rohanson" },
      {
        property: "og:description",
        content:
          "Two-year warranty coverage, servicing steps, service options and watch registration for Paul Rohanson timepieces.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const COVERAGE: { key: string; covered: boolean }[] = [
  { key: "Movement defects", covered: true },
  { key: "Water resistance seals", covered: true },
  { key: "Factory assembly faults", covered: true },
  { key: "Dial and hands", covered: true },
  { key: "Accidental damage", covered: false },
  { key: "Scratches and normal wear", covered: false },
  { key: "Unauthorised servicing", covered: false },
  { key: "Battery replacement", covered: false },
];

const STEPS = [
  { n: "1", label: "Register", duration: "1 day" },
  { n: "2", label: "Ship", duration: "3–5 days" },
  { n: "3", label: "Assess", duration: "2 days" },
  { n: "4", label: "Service", duration: "4–6 weeks" },
  { n: "5", label: "Return", duration: "3–5 days" },
];

const OPTIONS = [
  { tier: "Complete service", frequency: "Every 5 years", price: "From ₱1,200.00" },
  { tier: "Partial service", frequency: "Every 2–3 years", price: "From ₱750.00" },
  { tier: "Strap and battery", frequency: "As needed", price: "From ₱350.00" },
];

/** Every support route ends at client care until centres and retailers are listed. */
const SUPPORT: { name: string; link: string }[] = [
  { name: "Client care", link: "Contact us" },
  { name: "Service centre", link: "Ask about a centre" },
  { name: "Authorised retailers", link: "Ask about a retailer" },
];

const STEP_ICONS: LucideIcon[] = [ShieldCheck, Truck, ScanSearch, Wrench, PackageCheck];

function Page() {
  return (
    <div className="relative isolate overflow-hidden pb-24" style={tintVars(DEFAULT_TINT)}>
      <Intro />
      <Coverage />
      <Process />
      <Options />
      <Register />
      <Support />
    </div>
  );
}

/* ── Hero: promise on the left, the two years set inside a bezel ── */

function Intro() {
  const years = W.coverage.subheading.split(" ")[0] ?? "Two";
  const words = W.intro.heading.split(" ");
  return (
    <section aria-labelledby="wr-h" className="relative">
      <Ambient tint={DEFAULT_TINT} className="-z-10" />
      <div className="pr-shell pb-10 pt-14 lg:pb-16 lg:pt-16">
        <div className="pr-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="pv-copy lg:col-span-7">
            <nav aria-label="Breadcrumb" className="sr-label">
              <Link to="/" className="hover:text-platinum">
                Home
              </Link>
              <span className="px-2">/</span>
              <span className="text-silver">Warranty and service</span>
            </nav>
            <h1 id="wr-h" className="pv-title mt-6 text-[46px] md:text-[68px] xl:text-[84px]">
              <span className="block">{words.slice(0, 1).join(" ")}</span>
              <span className="block" data-accent="true">
                {words.slice(1).join(" ")}
              </span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[15.5px] leading-[1.7] text-silver">
              {W.intro.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#register" className="sr-btn pv-shine">
                {W.intro.link} <ChevronRight size={14} aria-hidden="true" />
              </a>
              <a href="#service" className="sr-btn sr-btn-ghost">
                {W.process.heading}
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="wr-seal">
              <div aria-hidden="true" className="pv-stage-glow" />
              <Bezel label="Paul Rohanson · Certificate of warranty · Worldwide" />
              <div className="wr-seal-copy">
                <span className="wr-seal-num">{years === "Two" ? "2" : years}</span>
                <span className="wr-seal-unit">Year warranty</span>
                <span className="wr-seal-sub">From the date of purchase</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Coverage: two columns, covered and not ──────────────────────── */

function Coverage() {
  const yes = COVERAGE.filter((r) => r.covered);
  const no = COVERAGE.filter((r) => !r.covered);
  return (
    <section aria-labelledby="cov-h" className="pr-shell py-16 lg:py-24">
      <Reveal className="pr-container">
        <Eyebrow n="01" label={W.coverage.subheading} />
        <h2 id="cov-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
          {W.coverage.heading}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <CoverList title="Covered" items={yes.map((r) => r.key)} positive />
          <CoverList title="Not covered" items={no.map((r) => r.key)} />
        </div>
      </Reveal>
    </section>
  );
}

function CoverList({
  title,
  items,
  positive = false,
}: {
  title: string;
  items: string[];
  positive?: boolean;
}) {
  const Icon = positive ? Check : X;
  return (
    <div className="wr-cover" data-positive={positive ? "true" : undefined}>
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-[18px] font-700 uppercase tracking-[0.06em] text-pure-white">
          {title}
        </h3>
        <span className="sr-label">{items.length} items</span>
      </div>
      <ul className="mt-5">
        {items.map((it) => (
          <li key={it} className="wr-cover-row">
            <span className="wr-cover-icon" aria-hidden="true">
              <Icon size={13} strokeWidth={2.5} />
            </span>
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Process: five steps on one line ─────────────────────────────── */

function Process() {
  return (
    <section
      id="service"
      aria-labelledby="proc-h"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div aria-hidden="true" className="cl-wash cl-wash-right" />
      <div className="pr-shell relative py-16 lg:py-24">
        <Reveal className="pr-container">
          <Eyebrow n="02" label="Step by step" />
          <h2 id="proc-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
            {W.process.heading}
          </h2>
          <ol className="wr-steps mt-12">
            {STEPS.map((s, i) => {
              const Icon = STEP_ICONS[i] ?? Wrench;
              return (
                <li key={s.n} className="wr-step" style={{ ["--i" as string]: i }}>
                  <span className="pv-journey-node" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.6} />
                  </span>
                  <div className="wr-step-copy">
                    <p className="sr-ref">Step {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1.5 font-display text-[18px] font-700 uppercase tracking-[0.04em] text-pure-white">
                      {s.label}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-silver">
                      {W.process.bodies[s.label]}
                    </p>
                    <span className="wr-step-time">{s.duration}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Service options ─────────────────────────────────────────────── */

function Options() {
  return (
    <section aria-labelledby="opt-h" className="pr-shell py-16 lg:py-24">
      <Reveal className="pr-container">
        <Eyebrow n="03" label="Choose a service" />
        <h2 id="opt-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
          {W.options.heading}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {OPTIONS.map((o, i) => {
            const [from, ...rest] = o.price.split(" ");
            return (
              <article key={o.tier} className="wr-opt">
                <p className="sr-label">{o.frequency}</p>
                <h3 className="mt-3 font-display text-[22px] font-700 uppercase tracking-[0.03em] text-pure-white">
                  {o.tier}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-silver">
                  {W.options.bodies[o.tier]}
                </p>
                <p className="wr-opt-price mt-8">
                  <span>{from}</span>
                  {rest.join(" ")}
                </p>
                <Link
                  to="/contact"
                  hash="write"
                  className="sr-btn sr-btn-ghost mt-6 w-full justify-center"
                >
                  {W.options.button} <ChevronRight size={14} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

/* ── Register ────────────────────────────────────────────────────── */

function Register() {
  const [values, setValues] = useState({ serial: "", date: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!values.serial.trim()) next["serial"] = "Enter the serial number";
    if (!values.date.trim()) next["date"] = "Enter the date of purchase";
    if (!values.email.trim()) next["email"] = "Enter your email address";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email))
      next["email"] = "Enter a valid email address";
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  }

  const fields: { name: "serial" | "date" | "email"; label: string; type: string }[] = [
    { name: "serial", label: "Serial number", type: "text" },
    { name: "date", label: "Date of purchase", type: "date" },
    { name: "email", label: "Email address", type: "email" },
  ];

  return (
    <section id="register" aria-labelledby="reg-h" className="pr-shell scroll-mt-24 py-8 lg:py-12">
      <Reveal className="pr-container">
        <div className="sr-panel pv-glow-card relative grid gap-10 p-6 md:p-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow n="04" label="Registration" />
            <h2 id="reg-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
              {W.register.heading}
            </h2>
            <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.7] text-silver">
              {W.register.body}
            </p>
          </div>
          <div className="lg:col-span-7">
            {done ? (
              <div className="ct-sent py-4">
                <span className="ct-sent-icon" aria-hidden="true">
                  <Check size={26} />
                </span>
                <p style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-6 !text-[30px]")}>
                  {W.register.success}
                </p>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className="flex flex-col gap-7">
                {fields.map((f) => {
                  const id = `w-${f.name}`;
                  const err = errors[f.name];
                  return (
                    <div key={f.name} className="ct-field" data-error={err ? "true" : undefined}>
                      <label htmlFor={id} className="ct-label">
                        {f.label}
                      </label>
                      <span className="ct-box">
                        <input
                          id={id}
                          type={f.type}
                          value={values[f.name]}
                          aria-invalid={Boolean(err)}
                          aria-describedby={err ? `${id}-error` : undefined}
                          onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                          className="ct-input wr-input"
                        />
                        <span aria-hidden="true" className="ct-line" />
                      </span>
                      {err ? (
                        <p id={`${id}-error`} className="ct-error">
                          {err}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
                <div>
                  <button type="submit" className="sr-btn pv-shine h-12 px-9">
                    {W.register.button} <ChevronRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ── Support ─────────────────────────────────────────────────────── */

function Support() {
  return (
    <section aria-labelledby="sup-h" className="pr-shell py-16 lg:py-24">
      <Reveal className="pr-container">
        <Eyebrow n="05" label="Still need help" />
        <h2 id="sup-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
          {W.support.heading}
        </h2>
        <ul className="mt-10 border-t border-white/[0.08]">
          {SUPPORT.map((s, i) => {
            const Icon = SUPPORT_ICONS[i] ?? Headset;
            return (
              <li key={s.name}>
                <Link to="/contact" hash="write" className="wr-sup">
                  <span className="ct-boutique-pin !h-11 !w-11" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[18px] font-700 uppercase tracking-[0.04em] text-pure-white">
                      {s.name}
                    </span>
                    <span className="mt-1 block text-[14px] text-silver">
                      {W.support.bodies[s.name]}
                    </span>
                  </span>
                  <span className="hidden text-[11px] uppercase tracking-[0.14em] text-platinum sm:inline">
                    {s.link}
                  </span>
                  <span className="sr-round shrink-0" aria-hidden="true">
                    <ChevronRight size={16} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
