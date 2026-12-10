import Link from "next/link";
import { site } from "@/data/site";
import HeroSceneLoader from "./HeroSceneLoader";
import Sparkles from "./Sparkles";
import HeroShowcase from "./HeroShowcase";

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      {/* CSS fallback orb (visible until / unless WebGL renders) */}
      <div aria-hidden className="absolute right-[-10%] top-1/2 -z-20 h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />

      <Sparkles className="-z-10" />

      {/* 3D scene */}
      <div className="absolute inset-0 -z-10 opacity-40">
        <HeroSceneLoader />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 via-transparent to-ink" />

      <div className="wrap grid min-h-[100svh] items-center gap-16 pb-24 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="flex flex-col">
        <p className="glass inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs text-bone/90 sm:text-sm">
          <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
          Open to freelance projects &amp; remote roles
        </p>
        <p className="eyebrow mt-5">
          {site.role} at {site.company}
        </p>

        <h1 id="hero-title" className="mt-6 tracking-tight">
          <span className="block text-base font-semibold tracking-normal text-accent sm:text-lg md:text-xl">
            Shopify, WordPress &amp; Next.js Developer
          </span>
          <span className="font-display mt-3 block text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.2rem] xl:text-[4.8rem]">
            Turning Ideas Into <em className="accent-text not-italic">Powerful</em> Digital Experiences.
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-mute">
          I&apos;m {site.name}, a {site.role} at {site.company}. I build high-performing <strong className="font-semibold text-bone">Shopify stores</strong>,{" "}
          <strong className="font-semibold text-bone">WordPress websites</strong> and custom{" "}
          <strong className="font-semibold text-bone">Next.js software</strong>, backed by technical SEO and conversion optimization, for
          businesses worldwide.
        </p>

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

        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute">
          <a className="transition hover:text-accent" href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a>
          <a className="transition hover:text-accent" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
          <a className="transition hover:text-accent" href={site.socials.upwork} target="_blank" rel="noopener noreferrer me">Upwork<span className="sr-only"> (opens in a new tab)</span></a>
        </p>

        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Specialities">
          {["Shopify & Shopify Plus", "WordPress", "Next.js & React", "SEO & CRO"].map((t) => (
            <li key={t} className="glass rounded-full px-4 py-1.5 text-xs text-bone/90 sm:text-sm">
              {t}
            </li>
          ))}
        </ul>
        </div>

        <HeroShowcase />
      </div>

      
    </section>
  );
}
