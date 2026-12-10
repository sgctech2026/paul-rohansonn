import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouterState } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, Check, Mail, X } from "lucide-react";
import { FOOTER } from "@/content/footer";
import { IMG } from "@/data/images";

/**
 * Newsletter pop-up: brand, a short invitation and an email field on the
 * left, one watch standing in 3D on the right.
 *
 * It opens on every page load (each refresh), a few seconds in — once per
 * load, so moving between pages inside the site does not bring it back — and
 * never on the cart or checkout. Add ?newsletter=0 to an address to keep it
 * closed (for previews and tests).
 *
 * Like the footer form, the email is only checked here: it is not sent to a
 * mailing service yet.
 */

const DELAY = 3500;
/** set once it has opened during this page load */
let shownThisLoad = false;
const SKIP_PATHS = ["/cart", "/checkout", "/order-confirmation"];
const WATCH_A = "https://paulrohanson.b-cdn.net/Home/transparentbgviolet.webp";
const WATCH_B = "/images/cresc-liszt-cutout.png";

export function NewsletterPopup() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);
  const [aFailed, setAFailed] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (shownThisLoad || SKIP_PATHS.some((p) => pathname.startsWith(p))) return;
    if (new URLSearchParams(window.location.search).get("newsletter") === "0") return;
    let t = 0;
    const tryOpen = () => {
      // another pop-up (quick view, menu) is open: try again in a second
      if (document.querySelector("[role='dialog']")) {
        t = window.setTimeout(tryOpen, 1000);
        return;
      }
      shownThisLoad = true;
      setOpen(true);
    };
    t = window.setTimeout(tryOpen, DELAY);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(FOOTER.newsletter.error);
      input.current?.focus();
      return;
    }
    setError(null);
    setJoined(true);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="nl-overlay" />
        <DialogPrimitive.Content
          className="nl-card"
          onOpenAutoFocus={(e) => {
            // focus the card, not the field: no keyboard popping up on phones
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
        >
          <div className="nl-copy">
            <div className="nl-brand">
              <span
                aria-hidden="true"
                className="pr-logo nl-logo"
                style={{ backgroundImage: `url("${IMG.logo}")` }}
              />
              <span className="nl-brand-name">Paul Rohanson</span>
            </div>

            <p className="nl-eyebrow">
              Stay connected <span aria-hidden="true" />
            </p>
            <DialogPrimitive.Title className="nl-title">
              Be the first to know when a new watch <em>arrives</em>.
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="nl-body">
              {FOOTER.newsletter.body}
            </DialogPrimitive.Description>

            {joined ? (
              <p className="nl-done" role="status">
                <Check size={16} aria-hidden="true" />
                {FOOTER.newsletter.success}
              </p>
            ) : (
              <form className="nl-form" onSubmit={onSubmit} noValidate>
                <label htmlFor="nl-email" className="sr-only">
                  {FOOTER.newsletter.placeholder}
                </label>
                <Mail size={18} aria-hidden="true" className="nl-mail" />
                <input
                  ref={input}
                  id="nl-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "nl-error" : undefined}
                />
                <button type="submit" className="nl-go" aria-label="Join the list">
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </form>
            )}
            {error && (
              <p id="nl-error" className="nl-error" role="alert">
                {error}
              </p>
            )}
            <p className="nl-consent">{FOOTER.newsletter.consent}</p>

            <DialogPrimitive.Close className="nl-skip">
              {joined ? "Continue browsing" : "No thanks"}
            </DialogPrimitive.Close>
          </div>

          {/* one watch, standing in 3D on a dark floor, leaning toward the pointer */}
          <div
            aria-hidden="true"
            className="nl-visual"
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return;
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--px",
                ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
              );
              e.currentTarget.style.setProperty(
                "--py",
                ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
              );
            }}
            onPointerLeave={(e) => {
              e.currentTarget.style.setProperty("--px", "0");
              e.currentTarget.style.setProperty("--py", "0");
            }}
          >
            <span className="nl-halo" />
            <div className="nl-stage">
              <img
                className="nl-watch"
                src={aFailed ? WATCH_B : WATCH_A}
                alt=""
                decoding="async"
                onError={() => setAFailed(true)}
              />
              {/* its reflection on the floor */}
              <img
                className="nl-reflect"
                src={aFailed ? WATCH_B : WATCH_A}
                alt=""
                decoding="async"
              />
            </div>
            <span className="nl-floor" />
          </div>

          <DialogPrimitive.Close className="nl-close" aria-label="Close">
            <X size={18} aria-hidden="true" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
