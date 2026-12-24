"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Phone-only "Book a free audit" bar. Hides on the banner and wherever the booking form is on screen. */
export default function StickyCta() {
  const path = usePathname();
  const [hide, setHide] = useState(true);
  useEffect(() => {
    const targets = [...document.querySelectorAll(".hero, #book, .site-footer")];
    const seen = new Map();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      setHide([...seen.values()].some(Boolean));
    });
    targets.forEach((t) => io.observe(t));
    if (!targets.length) setHide(false);
    return () => io.disconnect();
  }, [path]);
  return (
    <div className={`sticky-cta${hide ? " hide" : ""}`}>
      <Link className="btn gold" href={path === "/" ? "#book" : "/contact/#book"}>Book a free store audit <span className="ar">→</span></Link>
    </div>
  );
}
