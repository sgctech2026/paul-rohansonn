import { Link } from "@tanstack/react-router";
import { ChevronRight, Headset, ShieldCheck, Truck, Wrench, type LucideIcon } from "lucide-react";
import { HOME } from "@/content/home";
import { IMG } from "@/data/images";
import { useReveal } from "@/hooks/use-reveal";
import { WatchMotion } from "@/components/showroom";

/**
 * "Protected beyond purchase" — a physical-looking warranty certificate
 * card (tilts with the cursor, holographic seal, sweeping sheen) beside
 * the four service commitments.
 */

const ICONS: LucideIcon[] = [ShieldCheck, Truck, Headset, Wrench];

function WarrantyCard() {
  const first = HOME.warranty.items[0];
  return (
    <WatchMotion tilt={12} className="mx-auto w-full max-w-[460px]">
      <div className="ws-card">
        <div aria-hidden="true" className="ws-card-guilloche" />
        <div className="relative flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="pr-logo h-9 w-9"
              style={{ backgroundImage: `url("${IMG.logo}")` }}
            />
            <span className="text-[10px] font-600 uppercase tracking-[0.22em] text-platinum">
              Paul Rohanson
            </span>
          </div>
          <span aria-hidden="true" className="ws-seal">
            <ShieldCheck size={18} strokeWidth={1.6} />
          </span>
        </div>

        <div className="relative mt-auto pt-6">
          <p className="text-[10px] uppercase tracking-[0.24em] text-silver">
            Certificate of warranty
          </p>
          <p
            style={{ fontWeight: 800 }}
            className="mt-2 font-display text-[24px] uppercase leading-none text-pure-white sm:text-[30px] md:text-[36px]"
          >
            {first?.title ?? "Warranty"}
          </p>
          <div className="mt-5 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-ash">Coverage</p>
              <p className="mt-1 text-[12px] tracking-[0.06em] text-platinum">Worldwide</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-ash">Delivery</p>
              <p className="mt-1 text-[12px] tracking-[0.06em] text-platinum">Insured</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-[0.2em] text-ash">Service</p>
              <p className="mt-1 text-[12px] tracking-[0.06em] text-platinum">In house</p>
            </div>
          </div>
        </div>
      </div>
    </WatchMotion>
  );
}

export function WarrantySection() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <section
      id="warranty-service"
      aria-labelledby="warranty-h"
      className="relative overflow-hidden bg-obsidian py-16 lg:py-24"
    >
      <div aria-hidden="true" className="ws-glow" />
      <div className="pr-shell relative">
        <div
          ref={ref}
          data-shown={shown}
          className="ws-grid pr-in grid grid-cols-12 items-center gap-3 md:gap-12 lg:gap-16"
        >
          <div className="col-span-5">
            <h2
              id="warranty-h"
              style={{ fontWeight: 800 }}
              className="font-display text-[30px] uppercase leading-[0.98] text-pure-white md:text-[38px] lg:text-[44px]"
            >
              {HOME.warranty.heading}
            </h2>
            <div className="mt-10">
              <WarrantyCard />
            </div>
          </div>

          <div className="col-span-7">
            <ul className="pr-in-stagger">
              {HOME.warranty.items.map((item, i) => {
                const Icon = ICONS[i] ?? ShieldCheck;
                return (
                  <li key={item.title} className="ws-row">
                    <span aria-hidden="true" className="ws-icon">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[15px] font-600 uppercase tracking-[0.08em] text-pure-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.55] text-silver">{item.body}</p>
                    </div>
                    <span aria-hidden="true" className="ws-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </li>
                );
              })}
            </ul>
            <Link
              to="/warranty-service"
              className="sr-btn mt-8"
              style={{ ["--sr-accent" as string]: "rgb(var(--lx-deep))" }}
            >
              Warranty and service
              <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
