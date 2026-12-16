"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./curve.css";

/**
 * Store pages on a curve. Each card shows the brand logo centred above the page.
 * The centred page scrolls itself from top to bottom; "View full page" opens the whole capture.
 */
export default function CurvedShowcase({ stores }) {
  const track = useRef(null);
  const dialog = useRef(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);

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

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const onKeyDown = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    show(active + (e.key === "ArrowRight" ? 1 : -1));
  };

  const current = open !== null ? stores[open] : null;

  return (
    <div className="curve" role="region" aria-roledescription="carousel" aria-label="Live stores">
      <div className="curve-track" ref={track} onScroll={bend} onKeyDown={onKeyDown}>
        {stores.map((s, i) => (
          <div className="curve-slide" key={s.url} onFocus={() => show(i)}>
            <article className={`curve-card${i === active ? " is-active" : ""}`}>
              <span className="curve-bar" aria-hidden="true">
                <i /><i /><i />
                <span>{s.host}</span>
              </span>
              <span className="curve-logo" style={s.logoBg ? { background: s.logoBg } : undefined}>
                {s.logo ? <img src={s.logo} alt={`${s.name} logo`} loading="lazy" /> : <b>{s.name}</b>}
              </span>
              <button type="button" className="curve-shot" onClick={() => setOpen(i)} aria-label={`View the full ${s.name} page`}>
                <img src={s.image} alt="" loading={Math.abs(i - 2) < 3 ? "eager" : "lazy"} onError={(e) => (e.currentTarget.style.display = "none")} />
                <span className="curve-zoom">View full page</span>
              </button>
              <div className="curve-name">
                <div>
                  <h3>{s.name}</h3>
                  <small>{s.platform}</small>
                </div>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  Visit store ↗<span className="sr-only"> {s.name} (opens in a new tab)</span>
                </a>
              </div>
            </article>
          </div>
        ))}
      </div>
      <div className="curve-nav">
        <button type="button" onClick={() => show(active - 1)} disabled={active === 0} aria-label="Previous store">←</button>
        <span aria-live="polite">{active + 1} / {stores.length}</span>
        <button type="button" onClick={() => show(active + 1)} disabled={active === stores.length - 1} aria-label="Next store">→</button>
      </div>

      <dialog className="curve-full" ref={dialog} onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && setOpen(null)} aria-label={current ? `${current.name} full page` : "Full page"}>
        {current && (
          <div className="curve-full-in">
            <div className="curve-full-head">
              {current.logo ? (
                <span className="curve-full-logo" style={{ background: current.logoBg }}><img src={current.logo} alt={`${current.name} logo`} /></span>
              ) : (
                <b>{current.name}</b>
              )}
              <a className="btn" href={current.url} target="_blank" rel="noopener noreferrer">Visit {current.host} ↗</a>
              <button type="button" className="curve-close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
            </div>
            <div className="curve-full-body">
              <img src={current.image} alt={`Full ${current.name} home page`} />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
