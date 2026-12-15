import { site } from "@/data/site";
import { credentials } from "@/data/skills";
import Reveal from "./Reveal";

export default function Profile() {
  const facts = [
    ["Role", `${site.role} at ${site.company}`],
    ["Known for", "Shopify, WordPress and Next.js builds"],
    ["Experience", "200+ Shopify stores · 50+ WordPress websites · 10+ custom builds"],
    ["Also leads", "Project management, QA and delivery"],
    ["Certification", `${credentials[0].title}, ${credentials[0].issuer} (${credentials[0].date})`],
  ];
  return (
    <section id="about" className="wrap section-y" aria-labelledby="about-title">
      <Reveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">At a glance</p>
          <h2 id="about-title" className="h2">Developer first. Lead by experience.</h2>
          <p className="mt-6 text-lg leading-relaxed text-mute">
            I started with HTML and CSS, moved through JavaScript, WordPress and Shopify, and now build with Next.js and backend
            technologies. Today I split my time between hands-on development and managing projects and teams, so work moves from
            requirements to delivery on time.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Profiles">
            <li><a className="chip" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a className="chip" href={site.socials.upwork} target="_blank" rel="noopener noreferrer me">Upwork ↗<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a className="chip" href={site.socials.github} target="_blank" rel="noopener noreferrer me">GitHub ↗<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a className="chip" href="/#book">Book a call</a></li>
          </ul>
        </div>
        <dl className="card divide-y divide-line overflow-hidden">
          {facts.map(([k, v]) => (
            <div key={k} className="grid gap-1 p-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="text-sm text-mute">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
