import SectionHeading from "./SectionHeading";

const faqs = [
  { q: "Which platforms do you work on?", a: "Shopify (including Shopify Plus), WordPress, and custom builds with Next.js and React, plus backend and CMS integrations." },
  { q: "What does the website audit cover?", a: "Performance and Core Web Vitals, technical and on-page SEO, user experience, and conversion opportunities such as product pages, cart and checkout." },
  { q: "Can you improve an existing store or website?", a: "Yes. I can optimize, redesign sections, add custom features, integrate apps and APIs, or rebuild when that makes more sense." },
  { q: "Do you build custom software and automations?", a: "Yes: web applications, admin portals, business dashboards, workflow automation and AI-powered automation." },
  { q: "How do we get started?", a: "Send the audit request or book a consultation. We'll talk through your goals and decide the best next step." },
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 md:py-32" aria-labelledby="faq-title">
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
