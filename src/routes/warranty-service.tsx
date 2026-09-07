import { useState } from "react";
import { Headset, MapPin, Wrench, type LucideIcon } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SUPPORT as SUPPORT_CONTENT } from "@/content/support";

const W = SUPPORT_CONTENT.warranty;

const SUPPORT_ICONS: LucideIcon[] = [Headset, Wrench, MapPin];

export const Route = createFileRoute("/warranty-service")({
  head: () => ({
    meta: [
      { title: "Warranty & Service — Paul Rohanson" },
      { name: "description", content: "Five-year warranty coverage, servicing steps, service options and watch registration for Paul Rohanson timepieces." },
      { property: "og:title", content: "Warranty & Service — Paul Rohanson" },
      { property: "og:description", content: "Five-year warranty coverage, servicing steps, service options and watch registration for Paul Rohanson timepieces." },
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

const SUPPORT: { name: string; link: string; to?: string }[] = [
  { name: "Client care", link: "Contact us", to: "/contact" },
  { name: "Service centre", link: "Find a centre" },
  { name: "Authorised retailers", link: "Find a retailer" },
];

function Check() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-success">
      <path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Cross() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-ash">
      <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Page() {
  return (
    <div className="pb-24">
      <Intro />
      <Coverage />
      <Process />
      <Options />
      <Register />
      <Support />
    </div>
  );
}

function Intro() {
  return (
    <section aria-label="Intro" className="pt-24">
      <div className="pr-shell">
        <div className="pr-container">
          <nav aria-label="Breadcrumb" className="mb-10 text-caption text-ash">
            <Link to="/" className="hover:text-platinum">
              Home
            </Link>
            <span className="px-2">/</span>
            <span className="text-silver">Warranty and service</span>
          </nav>
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <h1 className="text-h1 pr-heading w-full md:max-w-[640px]">{W.intro.heading}</h1>
            <a href="#register" className="text-caption text-silver underline underline-offset-4 hover:text-pure-white">
              {W.intro.link}
            </a>
          </div>
          <p className="text-body-l mt-8 max-w-[60ch] text-silver">{W.intro.body}</p>
        </div>
      </div>
    </section>
  );
}

function Coverage() {
  return (
    <section aria-label="Coverage" className="pr-surface-rich pr-section">
      <div className="pr-shell">
        <div className="pr-container">
          <h2 className="text-h2 pr-heading">{W.coverage.heading}</h2>
          <p className="mt-3 text-body-l text-silver">{W.coverage.subheading}</p>

          {/* Desktop / tablet table */}
          <div className="mt-10 hidden md:block">
            <div className="grid grid-cols-[1fr_140px_140px] border-b border-hairline py-5">
              <span className="sr-only">Item</span>
              <span className="text-caption text-ash">Covered</span>
              <span className="text-caption text-ash">Not covered</span>
            </div>
            {COVERAGE.map((row) => (
              <div key={row.key} className="grid grid-cols-[1fr_140px_140px] items-center border-b border-hairline py-5">
                <span className="text-body text-platinum">{row.key}</span>
                <span>{row.covered ? <Check /> : null}</span>
                <span>{row.covered ? null : <Cross />}</span>
              </div>
            ))}
          </div>

          {/* Mobile stack */}
          <div className="mt-10 md:hidden">
            {COVERAGE.map((row) => (
              <div key={row.key} className="flex items-center justify-between gap-4 border-b border-hairline py-5">
                <span className="text-body text-platinum">{row.key}</span>
                <span className={`text-caption ${row.covered ? "text-platinum" : "text-ash"}`}>
                  {row.covered ? "Covered" : "Not covered"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section aria-label="Service process" className="pr-section pt-0">
      <div className="pr-shell">
        <div className="pr-container">
          <h2 className="text-h2 pr-heading">{W.process.heading}</h2>

          {/* Desktop horizontal spine */}
          <ol className="mt-12 hidden gap-6 md:grid md:grid-cols-5">
            {STEPS.map((s, i) => (
              <li key={s.n} className="relative">
                <div className="relative mb-6 flex h-8 items-center">
                  {i < STEPS.length - 1 ? (
                    <span aria-hidden="true" className="absolute left-8 right-0 top-1/2 h-px bg-gunmetal" />
                  ) : null}
                  <span
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border text-caption ${
                      i === 0
                        ? "border-electric-purple bg-electric-purple text-pure-white"
                        : "border-gunmetal text-silver"
                    }`}
                  >
                    {s.n}
                  </span>
                </div>
                <p className="text-body text-platinum">{s.label}</p>
                <p className="text-body mt-4 text-silver">{W.process.bodies[s.label]}</p>
                <p className="mt-4 text-caption text-ash">{s.duration}</p>
              </li>
            ))}
          </ol>

          {/* Mobile vertical spine */}
          <ol className="mt-10 md:hidden">
            {STEPS.map((s, i) => (
              <li key={s.n} className="relative flex gap-4 pb-10">
                {i < STEPS.length - 1 ? (
                  <span aria-hidden="true" className="absolute bottom-0 left-4 top-8 w-px bg-gunmetal" />
                ) : null}
                <span
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-caption ${
                    i === 0 ? "border-electric-purple bg-electric-purple text-pure-white" : "border-gunmetal text-silver"
                  }`}
                >
                  {s.n}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-body text-platinum">{s.label}</p>
                  <p className="text-body mt-3 text-silver">{W.process.bodies[s.label]}</p>
                  <p className="mt-3 text-caption text-ash">{s.duration}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Options() {
  return (
    <section aria-label="Service options" className="pr-surface-rich pr-section pt-0">
      <div className="pr-shell">
        <div className="pr-container">
          <h2 className="text-h2 pr-heading">{W.options.heading}</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {OPTIONS.map((o) => (
              <div key={o.tier} className="border-t border-hairline pt-8">
                <h3 className="text-h3 text-pure-white">{o.tier}</h3>
                <p className="mt-2 text-caption text-ash">{o.frequency}</p>
                <p className="text-body mt-6 text-silver">{W.options.bodies[o.tier]}</p>
                <p className="mt-6 text-body-l text-platinum">{o.price}</p>
                <button type="button" className="pr-btn pr-btn-secondary mt-6">
                  {W.options.button}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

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
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) next["email"] = "Enter a valid email address";
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  }

  const fields: { name: "serial" | "date" | "email"; label: string; type: string }[] = [
    { name: "serial", label: "Serial number", type: "text" },
    { name: "date", label: "Date of purchase", type: "date" },
    { name: "email", label: "Email address", type: "email" },
  ];

  return (
    <section id="register" aria-label="Register your watch" className="pr-surface-wash border-b border-hairline py-24">
      <div className="pr-shell">
        <div className="pr-container">
          <h2 className="text-h2 pr-heading">{W.register.heading}</h2>
          <p className="text-body-l mt-6 max-w-[60ch] text-silver">{W.register.body}</p>

          {done ? (
            <p className="mt-10 flex items-center gap-3 text-body text-platinum">
              <Check />
              {W.register.success}
            </p>
          ) : (
            <form noValidate onSubmit={submit} className="mt-10">
              <div className="grid gap-6 md:grid-cols-3">
                {fields.map((f) => {
                  const id = `w-${f.name}`;
                  const err = errors[f.name];
                  return (
                    <div key={f.name}>
                      <label htmlFor={id} className="block text-caption text-silver">
                        {f.label}
                      </label>
                      <input
                        id={id}
                        type={f.type}
                        value={values[f.name]}
                        aria-invalid={Boolean(err)}
                        aria-describedby={err ? `${id}-error` : undefined}
                        onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                        className={`h-12 w-full border-0 border-b bg-transparent text-[14px] text-platinum placeholder:text-ash focus:outline-none ${
                          err ? "border-error" : "border-gunmetal focus:border-electric-purple"
                        }`}
                      />
                      {err ? (
                        <p id={`${id}-error`} className="mt-2 text-caption text-error">
                          {err}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
              <button type="submit" className="pr-btn pr-btn-primary mt-8">
                {W.register.button}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Support() {
  return (
    <section aria-label="Support" className="pr-section">
      <div className="pr-shell">
        <div className="pr-container">
          <h2 className="text-h2 pr-heading">{W.support.heading}</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {SUPPORT.map((s, i) => (
              <div key={s.name}>
                <div aria-hidden="true" className="flex h-10 w-10 items-center justify-center text-silver">
                  {(() => {
                    const Icon = SUPPORT_ICONS[i] ?? Headset;
                    return <Icon size={40} strokeWidth={1.5} aria-hidden="true" />;
                  })()}
                </div>
                <p className="mt-6 text-body text-platinum">{s.name}</p>
                <p className="text-body mt-4 text-silver">{W.support.bodies[s.name]}</p>
                {s.to ? (
                  <Link to="/contact" className="mt-6 inline-block text-caption text-silver underline underline-offset-4 hover:text-pure-white">
                    {s.link}
                  </Link>
                ) : (
                  <button type="button" className="mt-6 text-caption text-silver underline underline-offset-4 hover:text-pure-white">
                    {s.link}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
