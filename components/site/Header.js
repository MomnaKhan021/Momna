"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import MwkMark from "@/components/brand/MwkMark";
import { services } from "@/data/services";

export default function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setOpen(false);
    setDd(false);
  }, [path]);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && (setOpen(false), setDd(false));
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const cur = (href) => (path === href || (href !== "/" && path.startsWith(href)) ? "page" : undefined);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Momna Waryam Khan, home">
          <MwkMark size={38} title="" />
          <span>
            Momna Waryam Khan
            <small>Technical Lead · Shopify &amp; Web</small>
          </span>
        </Link>
        <button type="button" className="burger" aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <span />
        </button>
        <nav id="site-nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
          <Link href="/work/" aria-current={cur("/work/")}>Work</Link>
          <div className={`dd${dd ? " open" : ""}`}>
            <button type="button" aria-expanded={dd} onClick={() => setDd(!dd)}>
              Services <span aria-hidden="true">▾</span>
            </button>
            <div className="dd-menu">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}/`}>
                  <b>{s.title}</b>
                  <span>{s.short}</span>
                </Link>
              ))}
              <Link href="/services/">
                <b>All services →</b>
                <span>See how I can help, side by side.</span>
              </Link>
            </div>
          </div>
          <Link href="/about/" aria-current={cur("/about/")}>About</Link>
          <Link href="/contact/" aria-current={cur("/contact/")}>Contact</Link>
          <Link className="btn mobile-cta" href="/contact/#book">Book a free audit <span className="ar">→</span></Link>
        </nav>
        <Link className="btn sm header-cta" href="/contact/#book">Book a free audit <span className="ar">→</span></Link>
      </div>
    </header>
  );
}
