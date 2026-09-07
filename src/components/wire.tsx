import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/use-reveal";


export type WireRatio = "1:1" | "4:5" | "4:3" | "3:4" | "3:2" | "16:9" | "21:9" | "9:16";

const RATIO_MAP: Record<WireRatio, string> = {
  "1:1": "1 / 1",
  "4:5": "4 / 5",
  "4:3": "4 / 3",
  "3:4": "3 / 4",
  "3:2": "3 / 2",
  "16:9": "16 / 9",
  "21:9": "21 / 9",
  "9:16": "9 / 16",
};

export function WireImage({
  ratio = "4:5",
  label,
  className,
  src,
  decorative = false,
  eager = false,
  imgClassName,
  objectPosition = "center",
  fill = false,
  packaging = false,
}: {
  ratio?: WireRatio;
  label: string;
  className?: string;
  src?: string | undefined;
  decorative?: boolean;
  eager?: boolean;
  imgClassName?: string;
  objectPosition?: string;
  fill?: boolean;
  /** White-ground packaging shot: obsidian ground + multiply so the white drops out. */
  packaging?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  const product = false;

  return (
    <div
      role={showImage && decorative ? undefined : "img"}
      aria-label={showImage && decorative ? undefined : label}
      aria-hidden={showImage && decorative ? true : undefined}
      className={cn(
        "relative w-full overflow-hidden",
        packaging && showImage ? "bg-obsidian" : "bg-graphite",
        product && showImage ? "border-0" : "border border-gunmetal",
        packaging && showImage ? "border-0" : "",
        className,
      )}
      style={{ aspectRatio: product && showImage ? "1 / 1" : RATIO_MAP[ratio] }}
    >
      {showImage ? (
        <img
          src={src}
          alt={decorative ? "" : label}
          aria-hidden={decorative ? true : undefined}
          loading={eager ? "eager" : "lazy"}
          {...(eager ? { fetchPriority: "high" as const } : {})}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 h-full w-full",
            packaging || product ? "object-contain" : "pr-img object-cover",
            imgClassName,
          )}
          style={
            packaging
              ? {
                  objectPosition,
                  mixBlendMode: "multiply",
                  filter: "brightness(118%) contrast(105%)",
                }
              : { objectPosition }
          }
        />
      ) : (


        <>
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <line x1="0" y1="0" x2="100" y2="100" stroke="#303030" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
            <line x1="100" y1="0" x2="0" y2="100" stroke="#303030" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-[13px] leading-5 text-ash">
            {label}
          </span>
          <span className="absolute bottom-2 right-2 text-[13px] leading-5 text-ash">{ratio}</span>
        </>
      )}
    </div>
  );
}


export function WireHeading({
  lines = 1,
  width = "60%",
  className,
}: {
  lines?: number;
  width?: string;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("flex flex-col gap-3", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="pr-skeleton h-8 bg-gunmetal"
          style={{ width: i === lines - 1 && lines > 1 ? "45%" : width }}
        />
      ))}
    </div>
  );
}

export function WireText({
  lines = 3,
  width = "100%",
  className,
}: {
  lines?: number;
  width?: string;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("flex flex-col gap-3", className)} style={{ maxWidth: "68ch" }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="pr-skeleton h-3 bg-hairline"
          style={{ width: i === lines - 1 && lines > 1 ? "60%" : width }}
        />
      ))}
    </div>
  );
}

const SHOW_WIRE_LABELS = import.meta.env["VITE_SHOW_WIRE_LABELS"] === "true";

export function WireLabel({ children, className }: { children: ReactNode; className?: string }) {
  if (!SHOW_WIRE_LABELS) return null;
  return <p className={cn("text-[13px] leading-5 text-ash", className)}>[{children}]</p>;
}

export function WireSection({
  id,
  label,
  children,
  className,
}: {
  id: string;
  label: string;
  children?: ReactNode;
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section id={id} aria-label={label} className={cn("pr-section", className)}>
      <div className="pr-shell">
        <div ref={ref} data-shown={shown} className="pr-container pr-in">
          <WireLabel className="mb-6">{label}</WireLabel>
          {children}
        </div>
      </div>
    </section>

  );
}
