import { site, asset } from "@/data/site";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-28 md:py-40" aria-labelledby="about-title">
      <div className="grid items-center gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <Reveal>
          <TiltCard className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-[1.75rem] border border-line">
              <img
                src={asset("/images/momna-workspace.webp")}
                alt="Momna Waryam Khan working on her laptop in the office"
                width={900}
                height={1196}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl border border-line bg-panel/95 p-3 pr-5 backdrop-blur md:-right-8">
              <img
                src={asset("/images/momna-portrait.webp")}
                alt=""
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold leading-tight">{site.role}</p>
                <p className="text-xs text-mute">{site.company}</p>
              </div>
            </div>
          </TiltCard>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">About me</p>
            <h2 id="about-title" className="font-display mt-4 text-4xl leading-[1.08] md:text-6xl">
              Developer first. Lead by experience.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-mute">
              <p>
                I&apos;m {site.name}, a {site.role} at {site.company}. I started with HTML and CSS, moved through
                JavaScript, WordPress and Shopify, and now build with Next.js and backend technologies.
              </p>
              <p>
                Today I split my time between hands-on development and managing projects and teams: understanding
                what a client needs, coordinating developers, handling the technical implementation and getting
                work delivered on time.
              </p>
              <p>
                I&apos;ve worked with businesses and eCommerce brands across many industries, so I can help with a
                simple business website just as well as a full eCommerce platform or custom software.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-3 gap-4">
              {site.stats.map((s) => (
                <div key={s.label} className="card flex flex-col-reverse p-5">
                  <dt className="mt-1 text-xs text-mute md:text-sm">{s.label}</dt>
                  <dd className="font-display text-3xl text-accent md:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
