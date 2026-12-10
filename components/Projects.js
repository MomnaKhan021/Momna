import { projects } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import ProjectGrid from "./ProjectGrid";

export default function Projects() {
  return (
    <section id="work" className="wrap section-b" aria-labelledby="work-title">
      <SectionHeading
        id="work-title"
        eyebrow="01 · Selected work"
        title="Stores and products I've helped bring to life."
        text="A selection from 200+ Shopify stores, 50+ WordPress websites and 10+ custom builds. Live links are added as they become available."
      />
      <div className="mt-14">
        <ProjectGrid projects={projects} />
      </div>
    </section>
  );
}
