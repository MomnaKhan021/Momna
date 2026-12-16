import Link from "next/link";
import { projects } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

/** Six live projects with real screenshots, then a link to the full work page. */
export default function SelectedWork() {
  const picks = projects.filter((p) => p.url).slice(0, 6);
  return (
    <section id="work" className="wrap section-y" aria-labelledby="work-title">
      <SectionHeading
        id="work-title"
        eyebrow="Selected work"
        title="Live stores and websites, built and optimized."
        text="A selection from 200+ Shopify stores, 50+ WordPress websites and 10+ custom builds. Each preview is the live site."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.07} className="h-full">
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
      <div className="card mt-14 flex flex-col items-center gap-4 p-8 text-center md:p-12">
        <h3 className="font-display text-3xl md:text-4xl">200+ stores later, the playbook is proven.</h3>
        <p className="max-w-xl text-mute">Browse every project with filters for Shopify, WordPress, custom builds and eCommerce.</p>
        <Link href="/work/" className="btn btn-primary mt-2">See all work</Link>
      </div>
    </section>
  );
}
