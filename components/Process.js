import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const steps = [
  { t: "Audit", d: "Understand your goals and review the current site, store or system.", out: "Clear findings" },
  { t: "Plan", d: "Gather requirements, prioritise what matters and plan the tasks.", out: "Scoped roadmap" },
  { t: "Build & test", d: "Develop, review the code and QA before anything ships.", out: "Reviewed, tested work" },
  { t: "Launch & improve", d: "Deliver on time, then keep optimizing with SEO and CRO.", out: "Live and improving" },
];

export default function Process() {
  return (
    <section id="process" className="border-y border-line bg-panel/40" aria-labelledby="process-title">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-32">
        <SectionHeading id="process-title" eyebrow="08 · How I work" title="A simple process, from first call to launch." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t}>
              <Reveal delay={i * 0.07} className="h-full">
                <div className="glass h-full rounded-2xl p-6">
                  <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display mt-4 text-2xl">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{s.d}</p>
                  <p className="mt-5 border-t border-line pt-4 text-xs text-bone/80">↳ {s.out}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
