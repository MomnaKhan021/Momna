import Link from "next/link";
import ProjectVisual from "./ProjectVisual";
import BrowserFrame from "./BrowserFrame";
import TiltCard from "./TiltCard";

export default function ProjectCard({ project }) {
  const platform = project.platforms.join(" + ");
  return (
    <TiltCard className="h-full" max={4}>
      <article className="card flex h-full flex-col p-4">
        <BrowserFrame url={project.url} label={project.name}>
          <ProjectVisual name={project.name} platform={platform} image={project.image} bare />
        </BrowserFrame>

        <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
          <div className="flex flex-wrap gap-2">
            {[...project.platforms, ...project.tags].map((t) => (
              <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-mute">
                {t}
              </span>
            ))}
          </div>

          <h3 className="font-display mt-4 text-2xl">{project.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{project.description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent transition hover:text-bone"
                aria-label={`View ${project.name} live website (opens in a new tab)`}
              >
                View Project ↗
              </a>
            ) : (
              <span className="font-normal text-mute">Live link coming soon</span>
            )}
            {project.caseStudy && (
              <Link href={`/case-studies/${project.slug}/`} aria-label={`Read the ${project.name} case study`} className="transition hover:text-accent">
                Case study →
              </Link>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
