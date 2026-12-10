import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Eyebrow, LUXE_HEADING, Reveal } from "@/components/luxe";
import { FILMS, type Film } from "@/content/films";
import { FOOTER } from "@/content/footer";
import { tintFor } from "@/data/tints";
import { cn } from "@/lib/utils";

const FACEBOOK = FOOTER.social.find((s) => s.label === "Facebook" && s.href !== "#")?.href;

/** Cards shown either side of the centre one. */
const SIDE = 2;

/**
 * "In motion": a 3D card carousel of short films.
 *
 * - The centre card faces the viewer and plays its film; up to two cards on
 *   each side are turned towards the centre, smaller and further back. Only the
 *   centre card holds a <video>; the others show the film's cover image.
 * - Arrows, a tap on a side card, a swipe on the deck or the arrow keys move it.
 *   Films run one after another and the deck loops.
 * - Plays muted, only while on screen, never by itself under
 *   prefers-reduced-motion. Films the browser cannot decode are skipped.
 */
export function ShopReel() {
  const [films, setFilms] = useState<Film[]>(FILMS);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const reduce = useRef(false);
  const swipeX = useRef<number | null>(null);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const probe = document.createElement("video");
    setFilms(FILMS.filter((f) => !f.codec || probe.canPlayType(f.codec) !== ""));
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(([e]) => setInView(Boolean(e?.isIntersecting)), {
      threshold: 0.3,
    });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    setProgress(0);
    if (inView && !userPaused.current && !reduce.current) {
      v.muted = muted;
      void v.play().catch(() => undefined);
    } else {
      v.pause();
    }
  }, [active, inView, films]); // eslint-disable-line react-hooks/exhaustive-deps

  const n = films.length;
  const wrap = (i: number) => ((i % n) + n) % n;
  const select = (i: number) => {
    userPaused.current = false;
    setActive(wrap(i));
  };

  /** Signed distance from the centre card, taking the shorter way round the loop. */
  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      void v.play().catch(() => undefined);
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleSound = () => {
    const v = videoRef.current;
    const next = !muted;
    setMuted(next);
    if (!v) return;
    v.muted = next;
    if (!next && v.paused) {
      userPaused.current = false;
      void v.play().catch(() => undefined);
    }
  };

  const film = films[active] ?? films[0]!;

  return (
    <section ref={sectionRef} aria-labelledby="reel-h" className="relative overflow-hidden">
      <div className="pr-shell relative py-16 lg:py-24">
        <Reveal className="pr-container flex flex-col items-center text-center">
          <Eyebrow label="In motion" />
          <h2 id="reel-h" style={{ fontWeight: 800 }} className={cn(LUXE_HEADING, "mt-4")}>
            See them move
          </h2>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-silver">
            Unboxed, on the wrist and in the light. {n} short films across the collections.
          </p>
        </Reveal>

        <div
          className="cv-wrap mt-10 lg:mt-14"
          role="region"
          aria-roledescription="carousel"
          aria-label="Films"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") select(active + 1);
            if (e.key === "ArrowLeft") select(active - 1);
          }}
        >
          <button
            type="button"
            onClick={() => select(active - 1)}
            aria-label="Previous film"
            className="cv-arrow cv-arrow-left"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>

          <ul
            className="cv-deck"
            onPointerDown={(e) => {
              if (e.pointerType !== "mouse") swipeX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              const start = swipeX.current;
              swipeX.current = null;
              if (start === null) return;
              const dx = e.clientX - start;
              if (Math.abs(dx) > 45) select(active + (dx < 0 ? 1 : -1));
            }}
            onPointerCancel={() => (swipeX.current = null)}
          >
            {films.map((f, i) => {
              const o = offsetOf(i);
              const a = Math.abs(o);
              const on = o === 0;
              return (
                <li
                  key={f.src}
                  className="cv-card"
                  data-active={on ? "true" : undefined}
                  data-hidden={a > SIDE ? "true" : undefined}
                  aria-hidden={a > SIDE ? true : undefined}
                  style={
                    {
                      "--o": o,
                      "--a": a,
                      zIndex: 10 - a,
                    } as React.CSSProperties
                  }
                >
                  <div className="cv-face">
                    {on ? (
                      <video
                        ref={videoRef}
                        key={f.src}
                        src={f.src}
                        poster={f.poster}
                        muted
                        playsInline
                        preload="metadata"
                        aria-label={`${f.collection}: ${f.title}`}
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                        onEnded={() => select(active + 1)}
                        onTimeUpdate={(e) =>
                          setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))
                        }
                        className="cv-media"
                      />
                    ) : (
                      <img src={f.poster} alt="" loading="lazy" className="cv-media" />
                    )}

                    <span aria-hidden="true" className="cv-shade" />

                    <div className="cv-label">
                      <span
                        aria-hidden="true"
                        className="cv-dot"
                        style={{
                          background: f.collectionSlug
                            ? tintFor(f.collectionSlug).accent
                            : "#f2ede3",
                        }}
                      />
                      <span className="cv-title">
                        {f.collection === "All collections"
                          ? f.title
                          : `${f.collection} · ${f.title}`}
                      </span>
                      <span className="cv-sub">
                        {on ? (playing ? "Now playing" : "Paused") : "Tap to play"}
                      </span>
                    </div>

                    {!on && a <= SIDE && (
                      <button
                        type="button"
                        onClick={() => select(i)}
                        aria-label={`Play ${f.collection}: ${f.title}`}
                        className="cv-hit"
                      />
                    )}

                    {on && (
                      <>
                        <div className="cv-controls">
                          <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={playing ? "Pause film" : "Play film"}
                            className="sp-reel-btn"
                          >
                            {playing ? (
                              <Pause size={15} aria-hidden="true" />
                            ) : (
                              <Play size={15} aria-hidden="true" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={toggleSound}
                            aria-label={muted ? "Turn sound on" : "Turn sound off"}
                            aria-pressed={!muted}
                            className="sp-reel-btn"
                          >
                            {muted ? (
                              <VolumeX size={15} aria-hidden="true" />
                            ) : (
                              <Volume2 size={15} aria-hidden="true" />
                            )}
                          </button>
                        </div>
                        <span aria-hidden="true" className="cv-bar">
                          <span style={{ transform: `scaleX(${progress})` }} />
                        </span>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => select(active + 1)}
            aria-label="Next film"
            className="cv-arrow cv-arrow-right"
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          Film {active + 1} of {n}: {film.collection}, {film.title}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.14em]">
          {film.collectionSlug ? (
            <Link
              to="/collection/$slug"
              params={{ slug: film.collectionSlug }}
              className="inline-flex items-center gap-1 text-platinum hover:text-[var(--sr-accent)]"
            >
              Explore {film.collection} <ChevronRight size={12} aria-hidden="true" />
            </Link>
          ) : (
            <Link
              to="/collection"
              className="inline-flex items-center gap-1 text-platinum hover:text-[var(--sr-accent)]"
            >
              Explore the collections <ChevronRight size={12} aria-hidden="true" />
            </Link>
          )}
          {FACEBOOK && (
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-silver hover:text-platinum"
            >
              More on Facebook <ChevronRight size={12} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
