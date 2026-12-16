"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./curve.css";

/** Store pages on a curve. The centred page scrolls itself from top to bottom. */
export default function CurvedShowcase({ stores }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  const bend = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestGap = Infinity;
    [...el.children].forEach((slide, i) => {
      const card = slide.firstElementChild;
      const d = (slide.offsetLeft + slide.offsetWidth / 2 - mid) / slide.offsetWidth;
      const c = Math.max(-2, Math.min(2, d));
      card.style.transform = still
        ? "none"
        : `translateY(${c * c * 22}px) rotateY(${c * -24}deg) rotateZ(${c * 2.5}deg) scale(${1 - Math.abs(c) * 0.07})`;
      card.style.zIndex = String(10 - Math.round(Math.abs(c)));
      if (Math.abs(d) < bestGap) {
        best = i;
        bestGap = Math.abs(d);
      }
    });
    setActive(best);
  }, []);

  const show = useCallback((i, smooth = true) => {
    const el = track.current;
    const slide = el?.children[i];
    if (!slide) return;
    el.scrollTo({ left: slide.offsetLeft + slide.offsetWidth / 2 - el.clientWidth / 2, behavior: smooth ? "smooth" : "auto" });
  }, []);

  useEffect(() => {
    // A picture can fail before React attaches onError.
    track.current?.querySelectorAll("img").forEach((img) => {
      if (img.complete && !img.naturalWidth) img.style.display = "none";
    });
    show(Math.min(2, stores.length - 1), false);
    bend();
    window.addEventListener("resize", bend);
    return () => window.removeEventListener("resize", bend);
  }, [bend, show, stores.length]);

  const onKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    show(active + (e.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <div className="curve" role="region" aria-roledescription="carousel" aria-label="Live stores">
      <div className="curve-track" ref={track} onScroll={bend} onKeyDown={onKeyDown}>
        {stores.map((s, i) => (
          <div className="curve-slide" key={s.url}>
            <a className={`curve-card${i === active ? " is-active" : ""}`} href={s.url} target="_blank" rel="noopener noreferrer" onFocus={() => show(i)}>
              <span className="curve-bar">
                <i /><i /><i />
                <span>{s.host}</span>
              </span>
              <span className="curve-shot">
                <b>{s.name}</b>
                <img src={s.image} alt={`${s.name} store page`} onError={(e) => (e.currentTarget.style.display = "none")} />
              </span>
              <span className="curve-name">
                {s.name}
                <span>Visit store →</span>
              </span>
            </a>
          </div>
        ))}
      </div>
      <div className="curve-nav">
        <button type="button" onClick={() => show(active - 1)} disabled={active === 0} aria-label="Previous store">←</button>
        <span aria-live="polite">{active + 1} / {stores.length}</span>
        <button type="button" onClick={() => show(active + 1)} disabled={active === stores.length - 1} aria-label="Next store">→</button>
      </div>
    </div>
  );
}
