import { leadership } from "@/data/experience";
import { site } from "@/data/site";
import { MediaFrame } from "./MediaFrame";
import Reveal from "./Reveal";

export default function Leadership() {
  return (
    <section id="leadership" className="border-y border-line bg-panel/40" aria-labelledby="lead-title">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:py-36 lg:gap-20">
        <Reveal>
          <p className="eyebrow">04 · Leadership</p>
          <h2 id="lead-title" className="font-display mt-4 text-4xl leading-[1.08] md:text-6xl">
            {site.role}
            <span className="block text-mute">at {site.company}</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-mute">
            I combine hands-on development with project and team management, so projects move from requirements to
            delivery with clear ownership and quality at every step.
          </p>
          <MediaFrame
            src="/images/momna-desk.webp"
            srcSet="/images/momna-desk-480.webp 480w, /images/momna-desk.webp 900w, /images/momna-desk-1200.webp 1200w"
            alt="Momna Waryam Khan at her desk"
            width={900}
            height={1196}
            maxHeight="40rem"
            className="mx-auto mt-10 max-w-sm"
          />
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {leadership.map((l, i) => (
            <li key={l.title}>
              <Reveal delay={(i % 2) * 0.07} className="h-full">
                <div className="card h-full p-6">
                  <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display mt-3 text-xl">{l.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{l.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
