"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-ink/70 backdrop-blur-2xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-display text-xl tracking-tight" aria-label={`${site.name}, home`}>
          Momna<span className="text-accent">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm text-mute transition hover:text-bone">
              {n.label}
            </Link>
          ))}
          <Link href="/#book" className="btn btn-ghost !px-5 !py-2 text-sm">
            Book a call
          </Link>
          <Link href="/#audit" className="btn btn-primary !px-5 !py-2 text-sm">
            Free audit
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-px w-5 bg-bone transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-px w-5 bg-bone transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-px w-5 bg-bone transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line px-6 pb-8 pt-4 md:hidden">
          <ul className="flex flex-col">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="font-display block border-b border-line py-4 text-2xl"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#audit" onClick={() => setOpen(false)} className="btn btn-primary mt-6 w-full">
            Get a free audit
          </Link>
        </nav>
      )}
    </header>
  );
}
