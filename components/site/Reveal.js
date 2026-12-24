"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades sections in as they scroll into view. Runs again on every page change. */
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const els = [...document.querySelectorAll(".reveal:not(.in)")];
    const show = (e) => e.classList.add("in");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return els.forEach(show);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (show(e.target), io.unobserve(e.target))), { rootMargin: "0px 0px -5% 0px", threshold: 0.01 });
    els.forEach((e) => (e.getBoundingClientRect().top < innerHeight ? show(e) : io.observe(e)));
    const safety = setTimeout(() => document.querySelectorAll(".reveal:not(.in)").forEach((e) => e.getBoundingClientRect().top < innerHeight * 1.5 && show(e)), 1500);
    return () => (io.disconnect(), clearTimeout(safety));
  }, [path]);
  return null;
}
