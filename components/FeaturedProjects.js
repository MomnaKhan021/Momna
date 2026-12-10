import Link from "next/link";
import BrowserFrame from "./BrowserFrame";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";

/** Large alternating showcase for the top projects (screenshots, platform, description, live link). */
export default function FeaturedProjects({ projects }) {
  return (
    <ol className="space-y-16 md:space-y-28">
      {projects.map((p, i) => {
        const flip = i % 2 === 1;
        return (
          <li key={p.slug}>
            <Reveal className={`grid items-center gap-8 md:grid-cols-12 md:gap-12`}>
              <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name} live website (opens in a new tab)`} className="group block">
                    <BrowserFrame url={p.url} className="transition duration-500 group-hover:-translate-y-1">
                      <ProjectVisual name={p.name} platform={p.platforms.join(" + ")} image={p.image} bare />
                    </BrowserFrame>
                  </a>
                ) : (
                  <BrowserFrame label={p.name}>
                    <ProjectVisual name={p.name} platform={p.platforms.join(" + ")} image={p.image} bare />
                  </BrowserFrame>
                )}
              </div>

              <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
                <p className="eyebrow">
                  {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-3 text-3xl md:text-5xl">{p.name}</h3>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Platform and category">
                  {[...p.platforms, ...p.tags].map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
                <p className="mt-5 text-lg leading-relaxed text-mute">{p.description}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Visit live site ↗<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  {p.caseStudy && (
                    <Link href={`/case-studies/${p.slug}/`} className="btn btn-ghost">
                      Read case study
                    </Link>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
