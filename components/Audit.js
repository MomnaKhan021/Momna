import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import AuditForm from "./AuditForm";
import Booking from "./Booking";

const steps = [
  { t: "Send your site", d: "Share your URL and what you want to improve." },
  { t: "I review it", d: "Performance, SEO, UX and conversion opportunities." },
  { t: "We talk it through", d: "Book a consultation and walk through the findings together." },
];

export default function Audit() {
  return (
    <section id="audit" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-32" aria-labelledby="audit-title">
      <SectionHeading
        id="audit-title"
        eyebrow="09 · Free website audit"
        title="Find out what's holding your site back."
        text="Request an audit and book a consultation in one step, or pick a slot on my calendar."
      />

      <ol className="mt-10 grid gap-3 sm:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.t} className="glass rounded-2xl p-5">
            <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
            <p className="font-display mt-2 text-xl">{s.t}</p>
            <p className="mt-1 text-sm text-mute">{s.d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="glass rounded-3xl p-5 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl">Audit request</h3>
            <div className="mt-6">
              <AuditForm />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Booking />
        </Reveal>
      </div>
    </section>
  );
}
