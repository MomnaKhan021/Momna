import { skillGroups, credentials } from "@/data/skills";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-40" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        eyebrow="Technical skills"
        title="The toolkit behind the work."
      />

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 2) * 0.08} className={i === skillGroups.length - 1 ? "md:col-span-2" : ""}>
            <section className="card h-full p-8" aria-label={g.title}>
              <h3 className="font-display text-2xl">{g.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it} className="chip">
                    {it}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>

      {credentials.length > 0 && (
        <Reveal className="mt-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-line p-6 md:flex-row md:items-center md:justify-between">
            <p className="eyebrow">Certification</p>
            <ul className="flex flex-col gap-3 md:flex-row md:gap-10">
              {credentials.map((c) => (
                <li key={c.title} className="text-sm">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-semibold transition hover:text-accent">
                    {c.title} ↗<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <span className="text-mute">
                    {" "}
                    · {c.issuer} · {c.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}
    </section>
  );
}
