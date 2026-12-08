import { site } from "@/data/site";

export default function StatsBand() {
  return (
    <section aria-label="Experience at a glance" className="border-y border-line bg-panel/60 backdrop-blur">
      <dl className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-line px-2 sm:px-6">
        {site.stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse items-center px-2 py-8 text-center sm:py-12">
            <dt className="mt-1 text-[0.7rem] leading-tight text-mute sm:text-sm">{s.label}</dt>
            <dd className="gold-text font-display text-4xl sm:text-6xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
