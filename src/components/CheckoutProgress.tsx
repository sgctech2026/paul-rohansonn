import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

type StepKey = "cart" | "checkout" | "confirmation";

const STEPS: { key: StepKey; label: string; to: string }[] = [
  { key: "cart", label: "Cart", to: "/cart" },
  { key: "checkout", label: "Checkout", to: "/checkout" },
  { key: "confirmation", label: "Confirmation", to: "/order-confirmation" },
];

/** Three-step progress line shown above cart, checkout and confirmation. */
export function CheckoutProgress({ current }: { current: StepKey }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);

  return (
    <nav aria-label="Checkout progress" className="co-progress">
      <ol className="pr-shell flex h-16 items-center justify-center">
        {STEPS.map((step, i) => {
          const done = i < currentIndex;
          const isCurrent = i === currentIndex;
          const node = (
            <>
              <span className="co-step-dot" aria-hidden="true">
                {done ? <Check size={11} strokeWidth={3} /> : String(i + 1)}
              </span>
              <span className="co-step-label">{step.label}</span>
            </>
          );
          return (
            <li
              key={step.key}
              className="co-step"
              data-done={done ? "true" : undefined}
              data-current={isCurrent ? "true" : undefined}
            >
              {i > 0 && <span aria-hidden="true" className="co-step-line" />}
              {done ? (
                <Link to={step.to} className="flex items-center gap-2.5">
                  {node}
                </Link>
              ) : (
                <span
                  className="flex items-center gap-2.5"
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {node}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
