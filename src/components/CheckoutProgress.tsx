import { Link } from "@tanstack/react-router";

type StepKey = "cart" | "checkout" | "confirmation";

const STEPS: { key: StepKey; label: string; to: string }[] = [
  { key: "cart", label: "Cart", to: "/cart" },
  { key: "checkout", label: "Checkout", to: "/checkout" },
  { key: "confirmation", label: "Confirmation", to: "/order-confirmation" },
];

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M5 12.5 10 17.5 19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckoutProgress({ current }: { current: StepKey }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);

  return (
    <nav aria-label="Checkout progress" className="h-16 border-b border-hairline">
      <div className="pr-shell flex h-16 items-center justify-center">
        <ol className="flex items-center">
          {STEPS.map((step, i) => {
            const done = i < currentIndex;
            const isCurrent = i === currentIndex;

            const circle = (
              <span
                className={
                  done
                    ? "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-deep-purple text-pure-white"
                    : isCurrent
                      ? "flex h-5 w-5 shrink-0 items-center justify-center rounded-full ring-2 ring-electric-purple ring-inset"
                      : "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gunmetal"
                }
              >
                {done ? <Check className="h-3 w-3" /> : null}
              </span>
            );

            const label = (
              <span
                className={
                  isCurrent
                    ? "text-pure-white text-[13px] sm:text-[14px]"
                    : done
                      ? "text-silver text-[13px] sm:text-[14px]"
                      : "text-ash text-[13px] sm:text-[14px]"
                }
              >
                {step.label}
              </span>
            );

            return (
              <li key={step.key} className="flex items-center">
                {i > 0 ? <span aria-hidden="true" className="mx-3 h-px w-6 bg-gunmetal sm:mx-4 sm:w-16" /> : null}
                {done ? (
                  <Link to={step.to} className="flex items-center gap-2">
                    {circle}
                    {label}
                  </Link>
                ) : (
                  <span className="flex items-center gap-2" aria-current={isCurrent ? "step" : undefined}>
                    {circle}
                    {label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
