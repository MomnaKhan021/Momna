import { site } from "@/data/site";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import Booking from "./Booking";

const topics = ["Website development", "Shopify projects", "Custom software", "Business automation", "Technical consultation"];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-28 md:py-40" aria-labelledby="contact-title">
      <Reveal className="max-w-4xl">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title" className="font-display mt-4 text-5xl leading-[1.04] md:text-7xl">
          Let&apos;s build something <em className="text-accent not-italic">worth launching</em>.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
          Tell me about your project, or book a consultation and I&apos;ll audit your site with you.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {topics.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <Booking />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card p-6 md:p-8">
            <h3 className="font-display text-3xl">Send a message</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-8">
        <div className="grid gap-6 rounded-2xl border border-line p-6 md:grid-cols-[1fr_1fr_auto] md:items-center md:p-8">
          <div>
            <p className="eyebrow">Email</p>
            <ul className="mt-3 space-y-1">
              {site.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className="transition hover:text-accent">
                    {e}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Hire me</p>
            <p className="mt-3 text-mute">Available for freelance projects and remote opportunities.</p>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="Social profiles">
            <li>
              <a className="chip" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer me">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a className="chip" href={site.socials.upwork} target="_blank" rel="noopener noreferrer me">
                Upwork ↗
              </a>
            </li>
            <li>
              <a className="chip" href={site.socials.github} target="_blank" rel="noopener noreferrer me">
                GitHub ↗
              </a>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
