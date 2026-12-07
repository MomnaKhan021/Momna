import Link from "next/link";
import { caseStudies } from "@/data/caseStudies";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function CaseStudies() {
  return (
    <section id="case-studies" className="border-y border-line bg-panel/40" aria-labelledby="cs-title">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-36">
        <SectionHeading
          id="cs-title"
          eyebrow="02 · Case studies"
          title="A closer look at the work behind the screens."
          text="Specific features and implementations I built on selected projects."
        />

        <ul className="mt-14 divide-y divide-line border-y border-line">
          {caseStudies.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * 0.04}>
                <Link
                  href={`/case-studies/${c.slug}/`}
                  className="group grid items-center gap-3 py-8 transition md:grid-cols-[4rem_1.1fr_1.6fr_auto] md:gap-8"
                >
                  <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-3xl transition group-hover:translate-x-2 group-hover:text-accent md:text-4xl">
                    {c.name}
                  </h3>
                  <p className="text-mute">{c.summary}</p>
                  <span aria-hidden className="hidden text-2xl text-mute transition group-hover:translate-x-1 group-hover:text-accent md:block">
                    →
                  </span>
                  <span className="sr-only">Read the {c.name} case study</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
