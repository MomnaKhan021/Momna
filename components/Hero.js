import Link from "next/link";
import { site } from "@/data/site";
import HeroSceneLoader from "./HeroSceneLoader";

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      {/* CSS fallback orb (visible until / unless WebGL renders) */}
      <div aria-hidden className="absolute right-[-10%] top-1/2 -z-20 h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />

      {/* 3D scene */}
      <div className="absolute inset-0 -z-10 md:left-[38%]">
        <HeroSceneLoader />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent md:via-ink/40" />

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6">
        <p className="eyebrow">
          {site.role} at {site.company}
        </p>

        <h1 id="hero-title" className="font-display mt-6 max-w-4xl text-[2.6rem] leading-[1.04] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          Turning Ideas Into <em className="text-accent not-italic">Powerful</em> Digital Experiences.
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-mute md:text-xl">{site.heroText}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/#audit" className="btn btn-primary">
            Get a Free Website Audit
          </Link>
          <Link href="/#work" className="btn btn-ghost">
            View My Work
          </Link>
          <Link href="/#contact" className="btn btn-ghost">
            Let&apos;s Work Together
          </Link>
        </div>

        <ul className="mt-12 flex flex-wrap gap-2" aria-label="Specialities">
          {["Shopify & Shopify Plus", "WordPress", "Next.js & React", "SEO & CRO"].map((t) => (
            <li key={t} className="glass rounded-full px-4 py-1.5 text-xs text-bone/90 sm:text-sm">
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-xs tracking-[0.3em] text-mute md:block">
        SCROLL
      </div>
    </section>
  );
}
