import Link from "next/link";
import { site, asset } from "@/data/site";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";

const topics = ["Website development", "Shopify projects", "Custom software", "Business automation", "Technical consultation"];

export default function Contact() {
  return (
    <section id="contact" className="relative wrap section-y" aria-labelledby="contact-title">
      <Reveal className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="h2 h2-xl">
            Your website should work as hard as <em className="text-accent not-italic">you do</em>.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
            Tell me about your project, or book a call and we&apos;ll look at your site together.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/#book" className="btn btn-primary">Book a free audit call</Link>
            <a href="#message" className="btn btn-ghost">Send a message</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {topics.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
        </div>
        <img
          src={asset("/images/momna-portrait.webp")}
          alt={`${site.name}, ${site.role}`}
          width={640}
          height={640}
          loading="lazy"
          decoding="async"
          className="mx-auto w-48 rounded-full border-4 border-accent object-cover sm:w-64 lg:w-full lg:max-w-xs"
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div id="message" className="card p-5 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl">Send a message</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass flex h-full flex-col justify-between gap-6 rounded-3xl p-5 sm:p-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl">Prefer a call?</h3>
              <p className="mt-3 text-mute">Pick a time on my calendar or request a free website audit.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/#book" className="btn btn-primary">Book a consultation</Link>
              <Link href="/#audit" className="btn btn-ghost">Free audit</Link>
            </div>
            <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
              <a className="chip" href={`mailto:${site.emails[0]}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent("Hi Momna,\n\nI'd like to discuss a project.\n\nWebsite / store:\nPlatform:\nWhat I need:\nTimeline:\n")}`}>
                Email a project enquiry
              </a>
              <a className="chip" href={`mailto:${site.emails[0]}?subject=${encodeURIComponent("Role opportunity")}&body=${encodeURIComponent("Hi Momna,\n\nI'd like to talk about a role.\n\nCompany:\nRole:\nRemote / location:\n")}`}>
                Email about a role
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-8">
        <div className="grid gap-6 rounded-2xl border border-line p-6 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center md:p-8">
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
          {site.phone && (
            <div>
              <p className="eyebrow">Phone / WhatsApp</p>
              <p className="mt-3 space-x-4">
                <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="transition hover:text-accent">
                  {site.phone}
                </a>
                <a
                  href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent"
                >
                  WhatsApp ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          )}
          <div>
            <p className="eyebrow">Hire me</p>
            <p className="mt-3 text-mute">Available for freelance projects and remote opportunities.</p>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="Social profiles">
            <li>
              <a className="chip" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer me">
                LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a className="chip" href={site.socials.upwork} target="_blank" rel="noopener noreferrer me">
                Upwork ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a className="chip" href={site.socials.github} target="_blank" rel="noopener noreferrer me">
                GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
