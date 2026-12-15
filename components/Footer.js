import Link from "next/link";
import { site, asset } from "@/data/site";

const pages = [
  ["Home", "/"],
  ["About", "/#about"],
  ["Services", "/#services"],
  ["Work", "/work/"],
  ["Free audit", "/#audit"],
  ["Contact", "/#contact"],
];

export default function Footer() {
  return (
    <footer className="border-t border-line pb-6">
      <div className="wrap grid gap-10 py-14 text-sm md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <img src={asset("/images/momna-portrait.webp")} alt="" width={640} height={640} loading="lazy" decoding="async" className="h-14 w-14 rounded-full border-2 border-accent object-cover" />
          <p className="font-display mt-4 text-xl">{site.name}</p>
          <p className="mt-2 max-w-xs text-mute">
            {site.role} at {site.company}. Shopify, WordPress and Next.js development with SEO and CRO.
          </p>
        </div>
        <nav aria-label="Footer pages">
          <p className="eyebrow">Pages</p>
          <ul className="mt-4 space-y-2">
            {pages.map(([l, h]) => (
              <li key={l}><Link href={h} className="text-mute transition hover:text-bone">{l}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Profiles">
          <p className="eyebrow">Profiles</p>
          <ul className="mt-4 space-y-2">
            <li><a className="text-mute transition hover:text-bone" href={site.socials.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a className="text-mute transition hover:text-bone" href={site.socials.upwork} target="_blank" rel="noopener noreferrer me">Upwork<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a className="text-mute transition hover:text-bone" href={site.socials.github} target="_blank" rel="noopener noreferrer me">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow">Get in touch</p>
          <ul className="mt-4 space-y-2 text-mute">
            {site.emails.map((e) => (
              <li key={e}><a className="transition hover:text-bone" href={`mailto:${e}`}>{e}</a></li>
            ))}
            {site.phone && (
              <li><a className="transition hover:text-bone" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a></li>
            )}
          </ul>
        </div>
      </div>
      <p className="wrap text-xs text-mute">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}
