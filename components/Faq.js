import SectionHeading from "./SectionHeading";
import { faqs } from "@/data/faq";


export default function Faq() {
  return (
    <section id="faq" className="wrap wrap-narrow section-y" aria-labelledby="faq-title">
      <SectionHeading id="faq-title" eyebrow="10 · FAQ" title="Questions, answered." />
      <div className="mt-10 divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden className="text-2xl text-accent transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-2xl leading-relaxed text-mute">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
