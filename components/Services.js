import { services } from "@/data/services";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-40" aria-labelledby="services-title">
      <SectionHeading
        id="services-title"
        eyebrow="05 · Capabilities"
        title="Complete digital solutions, under one roof."
        text="From a simple business website to a full eCommerce platform or custom software."
      />

      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 0.08} className="h-full">
            <article className="card group flex h-full flex-col p-8">
              <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display mt-5 text-2xl leading-tight md:text-[1.7rem]">{s.title}</h3>
              <p className="mt-3 text-mute">{s.summary}</p>
              <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm text-bone/85">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span aria-hidden className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {it}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
