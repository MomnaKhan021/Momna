import { projects } from "@/data/projects";
import { site } from "@/data/site";
import ProjectGrid from "@/components/ProjectGrid";

export const metadata = {
  title: "Selected Work: Shopify, WordPress & Custom Projects",
  description: `Browse Shopify stores, WordPress websites and custom builds by ${site.name}. Filter by platform and open the live sites.`,
  alternates: { canonical: `${site.url}/work/` },
};

export default function WorkPage() {
  return (
    <section className="wrap section-y pt-32 md:pt-40" aria-labelledby="all-work">
      <p className="eyebrow">Work</p>
      <h1 id="all-work" className="h2 !mt-3">Every project, in one place.</h1>
      <p className="mt-4 max-w-2xl text-lg text-mute">
        Shopify stores, WordPress websites and custom builds. Previews are live screenshots; links are added as they become available.
      </p>
      <div className="mt-10">
        <ProjectGrid projects={projects} />
      </div>
    </section>
  );
}
