import { projects } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import FeaturedProjects from "./FeaturedProjects";
import ProjectGrid from "./ProjectGrid";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <section id="work" className="wrap section-b" aria-labelledby="work-title">
      <SectionHeading
        id="work-title"
        eyebrow="01 · Selected work"
        title="Shopify stores and websites I've built and optimized."
        text="A selection from 200+ Shopify stores, 50+ WordPress websites and 10+ custom builds. Each preview is the live website."
      />

      <div className="mt-14 md:mt-20">
        <FeaturedProjects projects={featured} />
      </div>

      <div className="mt-24 md:mt-32">
        <h3 className="font-display text-3xl md:text-4xl">More projects</h3>
        <p className="mt-2 max-w-xl text-mute">Filter by platform or type. Live links are added as they become available.</p>
        <div className="mt-8">
          <ProjectGrid projects={rest} />
        </div>
      </div>
    </section>
  );
}
