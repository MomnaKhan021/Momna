import { site, asset } from "@/data/site";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { MediaFrame } from "./MediaFrame";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-40" aria-labelledby="about-title">
      <div className="grid items-center gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        <Reveal>
          <TiltCard className="relative mx-auto w-full max-w-sm sm:max-w-md">
            <MediaFrame
              src="/images/momna-workspace.webp"
              srcSet="/images/momna-workspace-480.webp 480w, /images/momna-workspace.webp 900w, /images/momna-workspace-1200.webp 1200w"
              alt="Momna Waryam Khan working on her laptop in the office"
              width={900}
              height={1196}
              maxHeight="42rem"
            />
            <div className="absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl border border-line bg-panel/95 p-3 pr-5 backdrop-blur md:-right-8">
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

        </div>
      </div>
    </section>
  );
}
