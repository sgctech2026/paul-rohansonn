import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Phone-only fold: on small screens the content hides behind a row the
 * visitor taps to open; from tablet width up the row is hidden and the
 * content always shows, so the laptop layout does not change.
 */
export function PhoneFold({
  title,
  hint,
  children,
  className,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={cn("pf", className)} data-open={open ? "true" : undefined}>
      <button
        type="button"
        className="pf-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="pf-title">{title}</span>
        {hint && <span className="pf-hint">{hint}</span>}
        <ChevronDown size={16} aria-hidden="true" className="pf-chev" />
      </button>
      <div id={id} className="pf-body">
        {children}
      </div>
    </div>
  );
}
