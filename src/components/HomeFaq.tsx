import { useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { HOME } from "@/content/home";
import { useReveal } from "@/hooks/use-reveal";

/**
 * "Questions, answered" — centred FAQ on the home page.
 *
 * Deliberately not a split layout: the warranty section directly above it
 * is "heading left, four ruled rows right", so this one is a single centred
 * column to keep the two from reading as the same block twice.
 *
 * Each collapsed question shows its at-a-glance answer (`short`) on the
 * right; opening it swaps that for the full answer. Questions toggle
 * independently and the first starts open.
 *
 * Accessibility: WAI-ARIA accordion pattern — a real <button> inside each
 * heading with aria-expanded/aria-controls, labelled regions, collapsed
 * panels removed from the accessibility tree (visibility: hidden in
 * styles.css), and Up/Down/Home/End moving between questions.
 */
export function HomeFaq() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const items = HOME.faq.items;
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true });

  const toggle = (i: number) => setOpen((o) => ({ ...o, [i]: !o[i] }));

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const triggers = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-faq-trigger]"),
    );
    const current = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;
    e.preventDefault();
    const last = triggers.length - 1;
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? last
          : e.key === "ArrowDown"
            ? (current + 1) % triggers.length
            : (current + last) % triggers.length;
    triggers[next]?.focus();
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-h"
      className="relative overflow-hidden bg-obsidian py-16 lg:py-24"
    >
      <div aria-hidden="true" className="hf-glow" />
      <div className="pr-shell relative">
        {/* full content width, like every other section */}
        <div ref={ref} data-shown={shown} className="pr-in">
          <div className="text-center">
            <p className="sr-label">FAQ</p>
            <h2
              id="faq-h"
              style={{ fontWeight: 800 }}
              className="mt-3 font-display text-[30px] uppercase !leading-[0.98] text-pure-white md:text-[38px] lg:text-[44px]"
            >
              {HOME.faq.heading}
            </h2>
            <p className="mx-auto mt-5 max-w-[52ch] text-[15px] leading-[1.65] text-silver">
              {HOME.faq.body}
            </p>
          </div>

          <div className="mt-10 border-t border-white/[0.07]" onKeyDown={onKeyDown}>
            {items.map((item, i) => {
              const isOpen = Boolean(open[i]);
              const id = `home-faq-${i}`;
              return (
                <div
                  key={item.question}
                  className="hf-item"
                  data-open={isOpen ? "true" : undefined}
                >
                  <h3>
                    <button
                      type="button"
                      id={`${id}-button`}
                      data-faq-trigger
                      aria-expanded={isOpen}
                      aria-controls={`${id}-panel`}
                      onClick={() => toggle(i)}
                      className="hf-trigger"
                    >
                      <span className="hf-q">{item.question}</span>
                      {item.short && (
                        <span className="hf-short" aria-hidden={isOpen || undefined}>
                          <span>
                            <span className="hf-short-text">{item.short}</span>
                          </span>
                        </span>
                      )}
                      <span aria-hidden="true" className="hf-toggle">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                          <path
                            d="M2 8H14"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                          <path
                            className="hf-toggle-v"
                            d="M8 2V14"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`${id}-panel`}
                    role="region"
                    aria-labelledby={`${id}-button`}
                    className="hf-panel"
                  >
                    <div>
                      <p className="hf-a">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <Link to="/contact" className="sr-btn sr-btn-ghost">
              All questions
              <ChevronRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
