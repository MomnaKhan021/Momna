import { asset, site } from "@/data/site";
import { projects } from "@/data/projects";
import BrowserFrame from "./BrowserFrame";
import ProjectVisual from "./ProjectVisual";

/** Portfolio collage shown at the very top: real screenshots of live projects in browser frames. */
export default function HeroShowcase() {
  const shots = projects.filter((p) => p.featured && p.image).slice(0, 3);
  const [main, second, third] = shots;
  if (!main) return null;

  const frame = (p, extra = "") => (
    <BrowserFrame url={p.url} label={p.name} className={extra}>
      <ProjectVisual name={p.name} platform={p.platforms.join(" + ")} image={p.image} bare />
    </BrowserFrame>
  );

  return (
    <div className="relative mx-auto w-full max-w-xl md:max-w-none" aria-label="Preview of recent projects">
      {/* Main project */}
      <a href={main.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${main.name} live website (opens in a new tab)`} className="relative z-10 block">
        {frame(main, "hero-float")}
      </a>

      {/* Supporting frames (hidden on small screens to keep the first view clean) */}
      {third && (
        <div className="hero-float-slow absolute -right-6 -top-10 z-0 hidden w-[52%] opacity-90 lg:block" aria-hidden="true">
          {frame(third)}
        </div>
      )}
      {second && (
        <div className="hero-float-slow absolute -bottom-12 -left-10 z-20 hidden w-[56%] lg:block" style={{ animationDelay: "-3s" }} aria-hidden="true">
          {frame(second)}
        </div>
      )}

      {/* Personal badge */}
      <div className="glass absolute -bottom-5 right-3 z-30 flex items-center gap-3 rounded-2xl p-2.5 pr-5 sm:right-6">
        <img
          src={asset("/images/momna-portrait.webp")}
          alt=""
          width={640}
          height={640}
          decoding="async"
          className="h-11 w-11 rounded-full border-2 border-accent object-cover"
        />
        <div>
          <p className="text-sm font-semibold leading-tight">{site.name}</p>
          <p className="text-xs text-mute">
            {site.role} · {site.company}
          </p>
        </div>
      </div>
    </div>
  );
}
