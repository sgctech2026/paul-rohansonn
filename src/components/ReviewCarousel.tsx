import { useRef, useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { HOME } from "@/content/home";
import { PRODUCT } from "@/content/product";
import { useReveal } from "@/hooks/use-reveal";
import { TickPager } from "@/components/showroom";
import { cn } from "@/lib/utils";
import { useMarquee } from "@/hooks/use-marquee";

/**
 * Customer review carousel. Uses only review copy that already exists in
 * content (product reviews + home testimonials, de-duplicated by author)
 * and the same rating summary shown on the product page.
 *
 * The reviews glide past without stopping, in a loop (see useMarquee): they
 * are drawn twice in a row and the second copy is hidden from screen
 * readers. Visitors can still swipe, use the arrows or the tick pager.
 */

type Review = { title?: string; body: string; author: string };

const REVIEWS: Review[] = (() => {
  const list: Review[] = PRODUCT.reviews.items.map((r) => ({
    title: r.title,
    body: r.body,
    author: r.author,
  }));
  const seen = new Set(list.map((r) => r.author));
  for (const t of HOME.testimonials.items) {
    if (!seen.has(t.attribution)) {
      list.push({ body: t.quote, author: t.attribution });
      seen.add(t.attribution);
    }
  }
  return list;
})();

/** Matches the summary shown on the product page. */
const AVERAGE = "4.8";

/** the list twice: the second copy is what makes the loop seamless */
const LOOPED = [...REVIEWS, ...REVIEWS];

function Stars({ size = 14 }: { size?: number }) {
  return (
    <span className="flex items-center gap-0.5 text-[#e0b062]" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .replace(/[^A-Z]/gi, "")
    .slice(0, 2)
    .toUpperCase();

/** left offset of card i inside the track */
const leftOf = (track: HTMLElement, i: number) => {
  const card = track.children[i] as HTMLElement | undefined;
  return card ? card.offsetLeft - track.offsetLeft : 0;
};

/** width of one full set of reviews */
const setWidth = (track: HTMLElement) => leftOf(track, REVIEWS.length) - leftOf(track, 0);

export function ReviewCarousel() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const trackRef = useRef<HTMLOListElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const total = REVIEWS.length;
  const { hold } = useMarquee(trackRef, total);

  /** if we are inside the second copy, jump back one set (looks identical) */
  const rewrap = () => {
    const t = trackRef.current;
    if (!t) return;
    const w = setWidth(t);
    if (w > 0 && t.scrollLeft >= w) t.scrollLeft -= w;
  };

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    hold(1800);
    track.scrollTo({ left: leftOf(track, i), behavior: "smooth" });
  };

  /** the card nearest the left edge of the view */
  const current = () => {
    const t = trackRef.current;
    if (!t) return 0;
    let best = 0;
    let dist = Infinity;
    for (let i = 0; i < t.children.length; i++) {
      const d = Math.abs(leftOf(t, i) - t.scrollLeft);
      if (d < dist) {
        dist = d;
        best = i;
      }
    }
    return best;
  };

  // keep the pager in step with the motion and with swipes
  const onScroll = () => {
    const i = current() % total;
    setIndex((prev) => (prev === i ? prev : i));
  };

  const go = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    hold(1800);
    rewrap();
    let i = current();
    if (dir === -1 && i === 0) {
      // step back from the first card: jump to the same card in the copy first
      t.scrollLeft = leftOf(t, total);
      i = total;
    }
    scrollToIndex(i + dir);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="shop-reviews-h"
      aria-roledescription="carousel"
      className="relative overflow-hidden pb-20 pt-4 lg:pb-28"
    >
      <div className="pr-shell">
        <div ref={ref} data-shown={shown} className="pr-in pr-container">
          {/* header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="sr-label">{PRODUCT.reviews.heading}</p>
              <h2
                id="shop-reviews-h"
                style={{ fontWeight: 800 }}
                className="mt-3 font-display text-[30px] uppercase !leading-[0.98] text-pure-white md:text-[40px]"
              >
                {HOME.testimonials.heading}
              </h2>
              <div className="mt-4 flex items-center gap-3">
                <Stars size={16} />
                <span className="text-[15px] font-600 text-pure-white">{AVERAGE}</span>
                <span className="text-[13px] text-silver">· {PRODUCT.reviews.summary}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="sr-round h-10 w-10"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className="sr-round h-10 w-10"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* track */}
          <ol
            ref={trackRef}
            onScroll={onScroll}
            tabIndex={0}
            aria-label="Customer reviews"
            className="mt-8 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden"
          >
            {LOOPED.map((r, i) => (
              <li
                key={`${r.author}-${i}`}
                // the second copy is only there for the loop: hidden from screen readers
                aria-hidden={i >= total ? true : undefined}
                aria-roledescription={i < total ? "slide" : undefined}
                aria-label={i < total ? `${i + 1} of ${total}` : undefined}
                className={cn(
                  "rv-card sr-card relative flex w-[calc((100%-16px)/3)] shrink-0 flex-col p-3 sm:p-5 md:w-[calc((100%-40px)/3)] md:p-7",
                  i % total === index &&
                    "border-[color-mix(in_srgb,var(--sr-accent)_45%,transparent)]",
                )}
              >
                <Quote
                  aria-hidden="true"
                  size={44}
                  strokeWidth={1}
                  className="absolute right-6 top-6 text-white/10"
                />
                <Stars />
                {r.title && (
                  <h3 className="mt-5 text-[16px] font-600 uppercase tracking-[0.06em] text-pure-white">
                    {r.title}
                  </h3>
                )}
                <p
                  className={cn(
                    "mb-6 text-[14.5px] leading-[1.65] text-platinum/85",
                    r.title ? "mt-3" : "mt-5",
                  )}
                >
                  “{r.body}”
                </p>
                <div className="mt-auto flex items-center gap-3 border-t border-white/5 pt-5">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[color-mix(in_srgb,var(--sr-accent)_25%,#111)] text-[11px] font-600 tracking-[0.06em] text-white"
                  >
                    {initials(r.author)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-500 text-pure-white">{r.author}</p>
                    <p className="flex items-center gap-1 text-[11px] text-silver">
                      <BadgeCheck size={12} aria-hidden="true" className="text-[#5fd27a]" />
                      Verified purchase
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex justify-center">
            <TickPager count={total} index={index} onSelect={scrollToIndex} label="Review" />
          </div>
        </div>
      </div>
    </section>
  );
}
