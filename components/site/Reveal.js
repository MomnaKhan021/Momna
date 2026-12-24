"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades sections in as they scroll into view. Runs again on every page change. */
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const els = [...document.querySelectorAll(".reveal:not(.in)")];
    const count = (el) => {
      const end = parseFloat(el.dataset.count);
      if (!end || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1400);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const show = (e) => e.classList.add("in");
    // Numbers count up the first time they come into view, wherever they are on the page.
    const nums = [...document.querySelectorAll("[data-count]:not([data-done])")];
    const nio = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.setAttribute("data-done", ""), count(e.target), nio.unobserve(e.target))), { threshold: 0.4 });
    nums.forEach((n) => nio.observe(n));
    if (!("IntersectionObserver" in window)) return els.forEach(show);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) els.forEach(show);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (show(e.target), io.unobserve(e.target))), { rootMargin: "0px 0px -5% 0px", threshold: 0.01 });
    els.forEach((e) => (e.getBoundingClientRect().top < innerHeight ? show(e) : io.observe(e)));
    const safety = setTimeout(() => document.querySelectorAll(".reveal:not(.in)").forEach((e) => e.getBoundingClientRect().top < innerHeight * 1.5 && show(e)), 1500);
    return () => (io.disconnect(), nio.disconnect(), clearTimeout(safety));
  }, [path]);
  return null;
}
