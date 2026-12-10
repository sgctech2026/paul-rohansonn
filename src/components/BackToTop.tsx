import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Floating "back to top" button, bottom right. It appears once the visitor
 * has scrolled past the first screen, shows how far down the page they are
 * as a gold ring, and glides back to the top (jumps under reduced motion).
 */
export function BackToTop() {
  const [shown, setShown] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShown(window.scrollY > window.innerHeight * 0.8);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const C = 2 * Math.PI * 22;
  return (
    <button
      type="button"
      className="to-top"
      data-shown={shown ? "true" : undefined}
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      aria-hidden={shown ? undefined : true}
      onClick={toTop}
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className="to-top-ring">
        <circle cx="24" cy="24" r="22" className="to-top-track" />
        <circle
          cx="24"
          cy="24"
          r="22"
          className="to-top-fill"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
        />
      </svg>
      <ArrowUp size={17} aria-hidden="true" />
    </button>
  );
}
