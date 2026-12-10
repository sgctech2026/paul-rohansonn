import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HOME } from "@/content/home";
import { useReveal } from "@/hooks/use-reveal";

/**
 * "Worn with confidence" — editorial split.
 *
 * Left: heading, a large running counter and the customers as ruled rows
 * (they are the tabs). The active row carries a hairline that fills like a
 * timer; its CSS animation *is* the clock (advance on `animationend`), so
 * hovering, keyboard focus or scrolling the section away pauses it exactly.
 *
 * Right: one oversized quote. Its words rise in one after another each time
 * it changes. Every quote is stacked in the same grid cell, so the section
 * keeps the height of the longest one and nothing below jumps.
 *
 * Under prefers-reduced-motion the hairline does not animate (no auto-advance)
 * and the words appear without movement.
 * Arrows, swipe on touch, Left/Right/Home/End on the rows.
 */

/** How long each quote stays up while the section runs itself. */
const INTERVAL_MS = 7000;

const pad = (n: number) => String(n).padStart(2, "0");

export function Testimonials() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const items = HOME.testimonials.items;
  const total = items.length;

  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStart = useRef<number | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0.35,
    });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const wrap = (i: number) => ((i % total) + total) % total;
  const go = (i: number) => setActive(wrap(i));
  const paused = hovering || focused || !inView;

  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const targets: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: total - 1,
    };
    const target = targets[e.key];
    if (target === undefined) return;
    e.preventDefault();
    const next = wrap(target);
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (start === null) return;
    const dx = e.clientX - start;
    if (Math.abs(dx) > 48) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-h"
      data-paused={paused ? "true" : undefined}
      className="relative overflow-hidden bg-obsidian py-16 lg:py-24"
    >
      <div aria-hidden="true" className="tq-glow" />
      <div className="pr-shell relative">
        <div
          ref={ref}
          data-shown={shown}
          className="pr-in pr-container grid gap-10 lg:grid-cols-12 lg:gap-12"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
          }}
        >
          {/* ── Left: heading, counter, customers ── */}
          {/* On phones this column dissolves (`contents`) so the order can be
              heading → quote → customers; on desktop it is a real column. */}
          <div className="contents lg:col-span-4 lg:flex lg:flex-col">
            <div className="order-1 lg:order-none">
              <p className="sr-label">Owner notes</p>
              <h2
                id="testimonials-h"
                style={{ fontWeight: 800 }}
                className="mt-4 font-display text-[30px] uppercase !leading-[0.98] text-pure-white md:text-[38px] lg:text-[44px]"
              >
                {HOME.testimonials.heading}
              </h2>

              <p aria-hidden="true" className="tq-count mb-10 mt-8 hidden lg:flex">
                <span className="tq-count-now" key={active}>
                  {pad(active + 1)}
                </span>
                <span className="tq-count-total">/ {pad(total)}</span>
              </p>
            </div>

            {total > 1 && (
              <div
                role="tablist"
                aria-label="Customers"
                aria-orientation="vertical"
                onKeyDown={onTabKeyDown}
                className="tq-list order-3 lg:order-none lg:mt-auto"
              >
                {items.map((t, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={t.attribution}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`testimonial-tab-${i}`}
                      aria-selected={on}
                      aria-controls={`testimonial-panel-${i}`}
                      tabIndex={on ? 0 : -1}
                      data-active={on ? "true" : undefined}
                      onClick={() => go(i)}
                      className="tq-row"
                    >
                      <span className="tq-row-num">{pad(i + 1)}</span>
                      <span className="tq-row-name">{t.attribution}</span>
                      <span aria-hidden="true" className="tq-row-line">
                        {on && (
                          <span
                            key={active}
                            className="tq-row-fill"
                            style={{ animationDuration: `${INTERVAL_MS}ms` }}
                            onAnimationEnd={() => go(active + 1)}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Right: the quote ── */}
          <div className="relative order-2 flex flex-col lg:order-none lg:col-span-8 lg:pl-12">
            <span aria-hidden="true" className="tq-bigmark">
              “
            </span>

            <div
              className="tq-stage"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipeStart.current = null)}
            >
              {items.map((t, i) => {
                const on = i === active;
                const words = t.quote.split(" ");
                return (
                  <figure
                    key={t.attribution}
                    id={`testimonial-panel-${i}`}
                    role="tabpanel"
                    aria-labelledby={`testimonial-tab-${i}`}
                    aria-hidden={on ? undefined : true}
                    data-active={on ? "true" : undefined}
                    className="tq-slide"
                  >
                    <blockquote className="tq-quote">
                      {/* Re-keyed on change so the words rise in again */}
                      <span key={on ? `on-${active}` : "off"} className="sr-only">
                        {t.quote}
                      </span>
                      <span aria-hidden="true">
                        {words.map((w, wi) => (
                          <span
                            key={`${on ? active : "off"}-${wi}`}
                            className="tq-word"
                            style={{ animationDelay: `${Math.min(wi * 35, 700)}ms` }}
                          >
                            {w}{" "}
                          </span>
                        ))}
                      </span>
                    </blockquote>
                    <figcaption className="tq-cite">
                      <span aria-hidden="true" className="tq-cite-rule" />
                      {t.attribution}
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            {total > 1 && (
              <div className="mt-10 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => go(active - 1)}
                  className="sr-round"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => go(active + 1)}
                  className="sr-round"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
