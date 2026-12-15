import Link from "next/link";
import { site, asset } from "@/data/site";
import { MediaFrame } from "./MediaFrame";

export default function Hero() {
  return (
    <section id="top" className="relative" aria-labelledby="hero-title">
      <div className="wrap grid items-center gap-12 pb-12 pt-28 md:pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="chip !border-accent/40 !text-accent">
            <span aria-hidden className="mr-2 mt-0.5 inline-block h-2 w-2 rounded-full bg-accent" />
            {site.role} at {site.company} · Open to freelance &amp; remote work
          </p>

          <h1 id="hero-title" className="mt-6">
            <span className="block text-base font-semibold text-accent sm:text-lg">Shopify, WordPress &amp; Next.js Developer</span>
            <span className="font-display mt-3 block text-5xl leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.5rem]">{site.name}.</span>
          </h1>

          <p className="font-display mt-6 text-2xl leading-snug text-bone sm:text-3xl">
            Build faster. <span className="text-accent">Convert more.</span> Scale with confidence.
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
            I build high-performing <strong className="font-semibold text-bone">Shopify stores</strong>,{" "}
            <strong className="font-semibold text-bone">WordPress websites</strong> and custom{" "}
            <strong className="font-semibold text-bone">Next.js software</strong>, backed by technical SEO and conversion optimization, for
            businesses worldwide.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/#book" className="btn btn-primary">
              Book a free audit call
            </Link>
            <Link href="/#audit" className="btn btn-ghost">
              Get your free website audit
            </Link>
          </div>

          <p className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute">
            <a className="transition hover:text-accent" href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a>
            <a className="transition hover:text-accent" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            <a className="transition hover:text-accent" href={site.socials.upwork} target="_blank" rel="noopener noreferrer me">Upwork<span className="sr-only"> (opens in a new tab)</span></a>
          </p>
        </div>

        {/* Headshot + stats */}
        <div className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="card overflow-hidden p-3">
            <MediaFrame
              src="/images/momna-workspace.webp"
              srcSet="/images/momna-workspace-480.webp 480w, /images/momna-workspace.webp 900w, /images/momna-workspace-1200.webp 1200w"
              alt="Momna Waryam Khan working at her laptop"
              width={900}
              height={1196}
              maxHeight="34rem"
              priority
            />
            <div className="px-3 pb-2 pt-4">
              <p className="font-display text-xl">{site.name}</p>
              <p className="text-sm text-mute">
                {site.role} · {site.company}
              </p>
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-3">
            {site.stats.map((s) => (
              <div key={s.label} className="card flex flex-col-reverse p-4 text-center">
                <dt className="mt-1 text-xs leading-tight text-mute">{s.label}</dt>
                <dd className="font-display text-3xl text-accent sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
