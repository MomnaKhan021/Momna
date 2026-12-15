import { journey } from "@/data/experience";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Journey() {
  return (
    <section id="journey" className="band" aria-labelledby="journey-title">
      <div className="wrap section-y">
        <SectionHeading
          id="journey-title"
          eyebrow="The story"
          title="From HTML and CSS to technical lead."
          text="A path built one skill at a time, each step widening what I can deliver for a client."
        />

        <ol className="relative mt-14 space-y-10 border-l border-line pl-8 md:ml-4 md:pl-12">
          {journey.map((step, i) => (
            <li key={step.title} className="relative">
              <span aria-hidden className="absolute -left-[2.55rem] top-1.5 grid h-5 w-5 place-items-center rounded-full border border-accent bg-ink md:-left-[3.55rem]">
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>
              <Reveal delay={i * 0.04}>
                <p className="eyebrow">Step {i + 1}</p>
                <h3 className="font-display mt-2 text-2xl md:text-3xl">{step.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-mute">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
