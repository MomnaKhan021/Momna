"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** 3D motion: cards tilt toward the pointer, and the banner layers move at different depths.
 * Mouse only; switched off for touch screens and reduced motion. */
const CARDS = ".svc, .pcard, .why-item, .cert, .award, .profile, .steps li, .curve-card.is-active";

export default function Motion3D() {
  const path = usePathname();
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e) => {
      const card = e.target.closest?.(CARDS);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        document.querySelectorAll(".tilting").forEach((c) => c !== card && (c.classList.remove("tilting"), c.style.removeProperty("--rx"), c.style.removeProperty("--ry")));
        if (card) {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.classList.add("tilting");
          card.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
          card.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
          card.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
          card.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
        }
        const hero = document.querySelector(".hero");
        if (hero) {
          const h = hero.getBoundingClientRect();
          if (e.clientY < h.bottom) {
            hero.style.setProperty("--px", ((e.clientX / innerWidth - 0.5) * 2).toFixed(3));
            hero.style.setProperty("--py", (((e.clientY - h.top) / h.height - 0.5) * 2).toFixed(3));
          }
        }
      });
    };
    const leave = () => document.querySelectorAll(".tilting").forEach((c) => c.classList.remove("tilting"));
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [path]);
  return null;
}
