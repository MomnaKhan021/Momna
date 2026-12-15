import { projects } from "@/data/projects";
import BrowserFrame from "./BrowserFrame";
import ProjectVisual from "./ProjectVisual";

/** Looping row of real project screenshots (CSS-only marquee, pauses on hover, static for reduced motion). */
export function ShotMarquee() {
  const shots = projects.filter((p) => p.image && p.url);
  const row = (hidden) => (
    <ul className="flex shrink-0 gap-5 pr-5" aria-hidden={hidden || undefined}>
      {shots.map((p) => (
        <li key={p.slug} className="w-72 shrink-0 sm:w-80">
          <BrowserFrame url={p.url} label={p.name}>
            <ProjectVisual name={p.name} platform={p.platforms.join(" + ")} image={p.image} bare />
          </BrowserFrame>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Recent project previews" className="marquee overflow-hidden py-4">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

/** Wall of project names (text marquee), the verified stand-in for a client-logo wall. */
export function NameMarquee() {
  const names = projects.map((p) => p.name);
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {names.map((n) => (
        <li key={n} className="font-display whitespace-nowrap text-xl text-mute md:text-2xl">
          {n}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Stores and websites I have worked on" className="band marquee overflow-hidden py-6">
      <p className="eyebrow mb-4 text-center">Stores &amp; websites I&apos;ve worked on</p>
      <div className="marquee-track marquee-slow flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
