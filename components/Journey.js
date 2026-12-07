import { journey } from "@/data/experience";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Journey() {
  return (
    <section id="journey" className="border-y border-line bg-panel/40" aria-labelledby="journey-title">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-36">
        <SectionHeading
          id="journey-title"
          eyebrow="Experience & expertise"
          title="From HTML and CSS to technical leadership."
          text="A path built one skill at a time, each step widening what I can deliver for a client."
        />

        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {journey.map((step, i) => (
            <li key={step.title} className="bg-ink">
              <Reveal delay={i * 0.06} className="h-full p-8 md:p-10">
                <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display mt-6 text-2xl md:text-3xl">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-mute">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
