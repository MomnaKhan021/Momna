import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const pillars = [
  {
    label: "Strategy",
    title: "Plan it right",
    text: "Understand the business, find what's holding the site back and plan the work.",
    items: ["Website and store audits", "Requirement gathering", "Task planning and delivery", "Technical consultation"],
  },
  {
    label: "Build",
    title: "Ship it well",
    text: "Clean, fast, maintainable builds on the platform that fits your business.",
    items: ["Shopify themes, Plus and integrations", "WordPress themes and plugins", "Next.js and React websites", "Custom software and automation"],
  },
  {
    label: "Grow",
    title: "Make it perform",
    text: "Turn more of your traffic into customers and keep improving.",
    items: ["Technical and on-page SEO", "Speed and Core Web Vitals", "CRO and A/B testing", "Cart and checkout improvements"],
  },
];

export default function Pillars() {
  return (
    <section id="what-i-do" className="band" aria-labelledby="pillars-title">
      <div className="wrap section-y">
        <SectionHeading id="pillars-title" eyebrow="What I do" title="Strategy, build and growth in one place." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.07} className="h-full">
              <article className="card flex h-full flex-col p-7">
                <p className="eyebrow">{p.label}</p>
                <h3 className="font-display mt-3 text-3xl">{p.title}</h3>
                <p className="mt-3 text-mute">{p.text}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm">
                  {p.items.map((it) => (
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
      </div>
    </section>
  );
}
